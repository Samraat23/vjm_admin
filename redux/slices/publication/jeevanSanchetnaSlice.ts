import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IJeevanSanchetna = BaseModel & {
  name?: string;
  active?: boolean;
  mrp?: Number;
  selling_price?: Number;
  thumbnail_image?: File[] | string;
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
    button_text: {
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
    button_text: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  jeevanSanchetnaList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IJeevanSanchetna[]>,
  singleJeevanSanchetnaState: {
    data: null,
    loading: null,
    addEditLoading: null,
    error: null
  } as BaseState<IJeevanSanchetna | null>
};

// Add and Edit JeevanSanchetna List
export const addEditJeevanSanchetnaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'jeevan/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        jeevansanchetna: {
          singleJeevanSanchetnaState: { data }
        }
      } = getState();

      dispatch(addEditJeevanSanchetnaListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        mrp: data.mrp,
        selling_price: data.selling_price,
        thumbnail_image: data.thumbnail_image,
        active: data.active
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/publication/sanchetna-list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/publication/sanchetna-list/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditJeevanSanchetnaListSuccess());
        dispatch(fetchJeevanSanchetnaList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditJeevanSanchetnaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditJeevanSanchetnaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchJeevanSanchetnaList = createAsyncThunk<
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
  'jeevan/fetchJeevanSanchetnaList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchJeevanSanchetnaListStart());
      const response = await fetchApi(
        `/publication/sanchetna-list/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchJeevanSanchetnaListSuccess({
              data: response.jeevanSanchetnaList,
              totalCount: response.totalJeevanSanchetnaCount
            })
          );
        } else {
          dispatch(fetchJeevanExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchJeevanSanchetnaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleJeevanSanchetnaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'jeevan/fetchSingleJeevanSanchetna',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleJeevanSanchetnaListStart());
      const response = await fetchApi(
        `/publication/sanchetna-list/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleJeevanSanchetnaListSuccess(response.jeevanSanchetnaData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleJeevanSanchetnaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleJeevanSanchetnaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const jeevanSanchetnaSlice = createSlice({
  name: 'jeevansanchetna',
  initialState,
  reducers: {
    setJeevanSanchetnaListData(state, action) {
      state.singleJeevanSanchetnaState.data = action.payload;
    },
    updateJeevanSanchetnaListData(state, action) {
      const oldData = state.singleJeevanSanchetnaState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleJeevanSanchetnaState.data = newData;
      } else {
        state.singleJeevanSanchetnaState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditJeevanSanchetnaListStart(state) {
      state.singleJeevanSanchetnaState.addEditLoading = true;
      state.singleJeevanSanchetnaState.error = null;
    },
    addEditJeevanSanchetnaListSuccess(state) {
      state.singleJeevanSanchetnaState.addEditLoading = false;
      state.singleJeevanSanchetnaState.error = null;
    },
    addEditJeevanSanchetnaListFailure(state, action) {
      state.singleJeevanSanchetnaState.addEditLoading = false;
      state.singleJeevanSanchetnaState.error = action.payload;
    },
    fetchJeevanSanchetnaListStart(state) {
      state.jeevanSanchetnaList.loading = true;
      state.jeevanSanchetnaList.error = null;
    },
    fetchJeevanSanchetnaListSuccess(state, action) {
      state.jeevanSanchetnaList.loading = false;
      const { data, totalCount } = action.payload;
      state.jeevanSanchetnaList.data = data;
      state.jeevanSanchetnaList.pagination.totalCount = totalCount;
      state.jeevanSanchetnaList.error = null;
    },
    fetchJeevanSanchetnaListFailure(state, action) {
      state.jeevanSanchetnaList.loading = false;
      state.jeevanSanchetnaList.error = action.payload;
    },
    fetchSingleJeevanSanchetnaListStart(state) {
      state.singleJeevanSanchetnaState.loading = true;
      state.singleJeevanSanchetnaState.error = null;
    },
    fetchSingleJeevanSanchetnaListSuccess(state, action) {
      state.singleJeevanSanchetnaState.loading = false;
      state.singleJeevanSanchetnaState.data = action.payload;
      state.singleJeevanSanchetnaState.error = null;
    },
    fetchSingleJeevanSanchetnaListFailure(state, action) {
      state.singleJeevanSanchetnaState.loading = false;
      state.singleJeevanSanchetnaState.error = action.payload;
    },
    fetchJeevanExportLoading(state, action) {
      state.jeevanSanchetnaList.loading = action.payload;
    }
  }
});

export const {
  setJeevanSanchetnaListData,
  updateJeevanSanchetnaListData,
  addEditJeevanSanchetnaListStart,
  addEditJeevanSanchetnaListSuccess,
  addEditJeevanSanchetnaListFailure,
  fetchJeevanSanchetnaListStart,
  fetchJeevanSanchetnaListSuccess,
  fetchJeevanSanchetnaListFailure,
  fetchSingleJeevanSanchetnaListStart,
  fetchSingleJeevanSanchetnaListSuccess,
  fetchSingleJeevanSanchetnaListFailure,
  fetchJeevanExportLoading
} = jeevanSanchetnaSlice.actions;
export default jeevanSanchetnaSlice.reducer;
