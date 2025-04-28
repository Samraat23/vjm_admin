import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IPressRelease = BaseModel & {
  title?: string;
  slug?: string;
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  active?: boolean;
  readMore?: boolean;
  thumbnailImage?: File[] | string;
  web?: {
    title: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
  app?: {
    title: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  pressReleaseList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPressRelease[]>,
  singlePressReleaseState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPressRelease | null>
};

export const addEditPressReleaseList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        pressrelease: {
          singlePressReleaseState: { data }
        }
      } = getState();

      dispatch(addEditPressReleaseListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        slug: data.slug,
        sequence: data.sequence,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        customCode: data.customCode,
        seoImage: data.seoImage,
        readMore: data.readMore,
        metaKeyword: data.metaKeyword,
        active: data.active,
        thumbnailImage: data.thumbnailImage,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/news/press-release/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/news/press-release/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditPressReleaseListSuccess());
        dispatch(fetchPressReleaseList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPressReleaseListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPressReleaseListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPressReleaseList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'news/fetchPressReleaseList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchPressReleaseListStart());

      const response = await fetchApi(
        `/news/press-release/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPressReleaseListSuccess({
              data: response.pressReleaseList,
              totalCount: response.totalPressReleaseCount
            })
          );
        } else {
          dispatch(fetchStoriesExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPressReleaseListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePressReleaseList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/fetchSinglePressRelease',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePressReleaseListStart());
      const response = await fetchApi(`/news/press-release/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSinglePressReleaseListSuccess(response.pressReleaseData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePressReleaseListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePressReleaseListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const pressReleaseSlice = createSlice({
  name: 'pressrelease',
  initialState,
  reducers: {
    setPressReleaseListData(state, action) {
      state.singlePressReleaseState.data = action.payload;
    },
    updatePressReleaseListData(state, action) {
      const oldData = state.singlePressReleaseState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePressReleaseState.data = newData;
      } else {
        state.singlePressReleaseState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditPressReleaseListStart(state) {
      state.singlePressReleaseState.loading = true;
      state.singlePressReleaseState.error = null;
    },
    addEditPressReleaseListSuccess(state) {
      state.singlePressReleaseState.loading = false;
      state.singlePressReleaseState.error = null;
    },
    addEditPressReleaseListFailure(state, action) {
      state.singlePressReleaseState.loading = false;
      state.singlePressReleaseState.error = action.payload;
    },
    fetchPressReleaseListStart(state) {
      state.pressReleaseList.loading = true;
      state.pressReleaseList.error = null;
    },
    fetchPressReleaseListSuccess(state, action) {
      state.pressReleaseList.loading = false;
      const { data, totalCount } = action.payload;
      state.pressReleaseList.data = data;
      state.pressReleaseList.pagination.totalCount = totalCount;
      state.pressReleaseList.error = null;
    },
    fetchPressReleaseListFailure(state, action) {
      state.pressReleaseList.loading = false;
      state.pressReleaseList.error = action.payload;
    },
    fetchSinglePressReleaseListStart(state) {
      state.singlePressReleaseState.loading = true;
      state.singlePressReleaseState.error = null;
    },
    fetchSinglePressReleaseListSuccess(state, action) {
      state.singlePressReleaseState.loading = false;
      state.singlePressReleaseState.data = action.payload;
      state.singlePressReleaseState.error = null;
    },
    fetchSinglePressReleaseListFailure(state, action) {
      state.singlePressReleaseState.loading = false;
      state.singlePressReleaseState.error = action.payload;
    },
    fetchStoriesExportLoading(state, action) {
      state.pressReleaseList.loading = action.payload;
    }
  }
});

export const {
  setPressReleaseListData,
  updatePressReleaseListData,
  addEditPressReleaseListStart,
  addEditPressReleaseListSuccess,
  addEditPressReleaseListFailure,
  fetchPressReleaseListStart,
  fetchPressReleaseListSuccess,
  fetchPressReleaseListFailure,
  fetchSinglePressReleaseListStart,
  fetchSinglePressReleaseListSuccess,
  fetchSinglePressReleaseListFailure,
  fetchStoriesExportLoading
} = pressReleaseSlice.actions;
export default pressReleaseSlice.reducer;
