import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { IPoojaCategory } from './categorySlice';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { IPoojaMainItem, IPoojaSubItem } from './itemSlice';

export type IPoojaList = BaseModel & {
  title?: string;
  slug?: string;
  shortDescription?: string;
  sequence?: number;
  categories?: IPoojaCategory;
  mainItems?: IPoojaMainItem[];
  subItems?: IPoojaSubItem[];
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  active?: boolean;
  desk_banner_image?: string | File;
  mob_banner_image?: string | File;
  thumbnail_image?: string | File;
  web?: {
    title: {
      en: string;
      hi: string;
    };
    shortDescription: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
  app?: {
    title: {
      en: string;
      hi: string;
    };
    shortDescription: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
};

const initialState = {
  poojaList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 0,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaList[]>,
  singlePoojaListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaList | null>
};

export const fetchPoojaList = createAsyncThunk<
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
  'pooja/fetchPoojaList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaListStart());
      const response = await fetchApi(
        `/pooja/list/all?page=${page || 1}&limit=${pageSize || 10}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaListSuccess({
              data: response.poojaList,
              totalCount: response.totalPoojaList
            })
          );
        } else {
          dispatch(fetchPoojaListLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaList: {
          singlePoojaListState: { data }
        }
      } = getState();

      dispatch(addEditPoojaListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();

      const reqData: any = {
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        sequence: data.sequence,
        desk_banner_image: data.desk_banner_image,
        mob_banner_image: data.mob_banner_image,
        thumbnail_image: data.thumbnail_image,
        categories: data?.categories ? data?.categories?._id : '',
        mainItems: data?.mainItems
          ? data?.mainItems?.map((item) => item._id)
          : [],
        subItems: data?.subItems ? data?.subItems?.map((item) => item._id) : [],
        app: data.app ? JSON.stringify(data.app) : undefined,
        web: data.web ? JSON.stringify(data.web) : undefined,
        active: data.active
      };

      Object.entries(reqData)?.forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/pooja/list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/pooja/list/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditPoojaListSuccess());
        dispatch(fetchPoojaList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglepoojalist',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaListStart());
      const response = await fetchApi(`/pooja/list/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSinglePoojaListSuccess(response.YugrishiPoojaData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaListSlice = createSlice({
  name: 'poojaList',
  initialState,
  reducers: {
    fetchPoojaListStart(state) {
      state.poojaList.loading = true;
      state.poojaList.error = null;
    },
    fetchPoojaListSuccess(state, action) {
      state.poojaList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaList.data = data;
      state.poojaList.pagination.totalCount = totalCount;
      state.poojaList.error = null;
    },
    fetchPoojaListFailure(state, action) {
      state.poojaList.loading = false;
      state.poojaList.error = action.payload;
    },
    fetchPoojaListLoading(state, action) {
      state.poojaList.loading = action.payload;
    },
    fetchSinglePoojaListStart(state) {
      state.singlePoojaListState.loading = true;
      state.singlePoojaListState.error = null;
    },
    fetchSinglePoojaListSuccess(state, action) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.data = action.payload;
      state.singlePoojaListState.error = null;
    },
    fetchSinglePoojaListFailure(state, action) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.error = action.payload;
    },
    addEditPoojaListStart(state) {
      state.singlePoojaListState.loading = true;
      state.singlePoojaListState.error = null;
    },
    addEditPoojaListSuccess(state) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.error = null;
    },
    addEditPoojaListFailure(state, action) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.error = action.payload;
    },
    setPoojaListData(state, action) {
      state.singlePoojaListState.data = action.payload;
    },
    updatePoojaListData(state, action) {
      const oldData = state.singlePoojaListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaListState.data = newData;
      } else {
        state.singlePoojaListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaListStart,
  fetchPoojaListSuccess,
  fetchPoojaListFailure,
  fetchPoojaListLoading,
  addEditPoojaListStart,
  addEditPoojaListSuccess,
  addEditPoojaListFailure,
  setPoojaListData,
  updatePoojaListData,
  fetchSinglePoojaListStart,
  fetchSinglePoojaListSuccess,
  fetchSinglePoojaListFailure
} = poojaListSlice.actions;
export default poojaListSlice.reducer;
