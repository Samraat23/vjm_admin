import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { ITag } from '../tagsSlice';
import { RootState } from '@/redux/store';

export type IPoojaCategory = BaseModel & {
  name?: string;
  sequence?: number;
  tags?: ITag[];
  type?: 'reference' | 'occasion';
  active?: boolean;
  web?: {
    title: {
      en: string;
      hi: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    shortDescription: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
  app?: {
    title: {
      en: string;
      hi: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    shortDescription: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  poojaCategoryList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaCategory[]>,
  singlePoojaCategoryState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaCategory | null>
};

// Yugrishi Pooja Category Section
export const fetchPoojaCategoryList = createAsyncThunk<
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
  'pooja/fetchPoojaCategoryList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaCategoryListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/category/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaCategoryListSuccess({
              data: response.poojaCategoryList,
              totalCount: response.totalPoojaCategory
            })
          );
        } else {
          dispatch(fetchPoojaCategoryLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaCategoryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('pooja/add', async (entityId, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      poojaCategory: {
        singlePoojaCategoryState: { data }
      }
    } = getState();

    dispatch(addEditPoojaCategoryStart());

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    const formData = new FormData();
    const reqData: any = {
      name: data.name,
      sequence: data.sequence,
      type: data.type,
      tags: data.tags ? data.tags?.map((tag: any) => tag?._id).join(',') : [],
      web: data.web ? JSON.stringify(data.web) : undefined,
      app: data.app ? JSON.stringify(data.app) : undefined,
      active: data.active
    };
    Object.entries(reqData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as string | Blob);
      }
    });

    let response;
    if (!entityId) {
      response = await fetchApi('/yugrishi-pooja/category/create', {
        method: 'POST',
        body: reqData
      });
    } else {
      response = await fetchApi(`/yugrishi-pooja/category/update/${entityId}`, {
        method: 'PUT',
        body: reqData
      });
    }

    if (response?.success) {
      dispatch(addEditPoojaCategorySuccess());
      dispatch(fetchPoojaCategoryList());
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditPoojaCategoryFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const fetchSinglePoojaCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglecategory',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaCategoryStart());
      const response = await fetchApi(
        `/yugrishi-pooja/category/get/${entityId}`,
        {
          method: 'GET'
        }
      );

      if (response?.success) {
        dispatch(fetchSinglePoojaCategorySuccess(response.categoryData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaCategoryFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaCategorySlice = createSlice({
  name: 'poojaCategory',
  initialState,
  reducers: {
    fetchPoojaCategoryListStart(state) {
      state.poojaCategoryList.loading = true;
      state.poojaCategoryList.error = null;
    },
    fetchPoojaCategoryListSuccess(state, action) {
      state.poojaCategoryList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaCategoryList.data = data;
      state.poojaCategoryList.pagination.totalCount = totalCount;
      state.poojaCategoryList.error = null;
    },
    fetchPoojaCategoryListFailure(state, action) {
      state.poojaCategoryList.loading = false;
      state.poojaCategoryList.error = action.payload;
    },
    fetchPoojaCategoryLoading(state, action) {
      state.poojaCategoryList.loading = action.payload;
    },
    fetchSinglePoojaCategoryStart(state) {
      state.singlePoojaCategoryState.loading = true;
      state.singlePoojaCategoryState.error = null;
    },
    fetchSinglePoojaCategorySuccess(state, action) {
      state.singlePoojaCategoryState.loading = false;
      state.singlePoojaCategoryState.data = action.payload;
      state.singlePoojaCategoryState.error = null;
    },
    fetchSinglePoojaCategoryFailure(state, action) {
      state.singlePoojaCategoryState.loading = false;
      state.singlePoojaCategoryState.error = action.payload;
    },
    addEditPoojaCategoryStart(state) {
      state.singlePoojaCategoryState.loading = true;
      state.singlePoojaCategoryState.error = null;
    },
    addEditPoojaCategorySuccess(state) {
      state.singlePoojaCategoryState.loading = false;
      state.singlePoojaCategoryState.error = null;
    },
    addEditPoojaCategoryFailure(state, action) {
      state.singlePoojaCategoryState.loading = false;
      state.singlePoojaCategoryState.error = action.payload;
    },
    setPoojaCategoryData(state, action) {
      state.singlePoojaCategoryState.data = action.payload;
    },
    updatePoojaCategoryData(state, action) {
      const oldData = state.singlePoojaCategoryState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaCategoryState.data = newData;
      } else {
        state.singlePoojaCategoryState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaCategoryListStart,
  fetchPoojaCategoryListSuccess,
  fetchPoojaCategoryListFailure,
  addEditPoojaCategoryStart,
  addEditPoojaCategorySuccess,
  addEditPoojaCategoryFailure,
  setPoojaCategoryData,
  updatePoojaCategoryData,
  fetchSinglePoojaCategoryStart,
  fetchSinglePoojaCategorySuccess,
  fetchSinglePoojaCategoryFailure,
  fetchPoojaCategoryLoading
} = poojaCategorySlice.actions;
export default poojaCategorySlice.reducer;
