import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IIntroScreen = BaseModel & {
  title?: {
    en?: string;
    hi?: string;
  };
  description?: {
    en?: string;
    hi?: string;
  };
  sequence?: number;
  image?: string;
  active?: boolean;
};

const initialState = {
  introScreenList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IIntroScreen[]>,
  singleIntroScreenState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IIntroScreen | null>
};

export const addEditIntroScreenList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'setting/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        //store name
        introScreen: {
          singleIntroScreenState: { data }
        }
      } = getState();

      dispatch(addEditIntroScreenListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        description: data.description
          ? JSON.stringify(data.description)
          : undefined,
        sequence: data.sequence,
        active: data.active,
        image: data.image
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/intro-screen/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/intro-screen/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditIntroScreenListSuccess());
        dispatch(fetchIntroScreenList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditIntroScreenListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditIntroScreenListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchIntroScreenList = createAsyncThunk<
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
  'introScreen/fetchIntroScreenList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchIntroScreenListStart());

      const response = await fetchApi(
        `/intro-screen/all?page=${page || 1}&limit=${pageSize || 5}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchIntroScreenListSuccess({
              data: response.introScreens,
              totalCount: response.total
            })
          );
        } else {
          dispatch(fetchIntroScreenExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchIntroScreenListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleIntroScreenList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'introScreen/fetchSingleIntroScreen',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    console.log('kjnckjna', entityId);
    try {
      dispatch(fetchSingleIntroScreenListStart());
      const response = await fetchApi(`/intro-screen/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleIntroScreenListSuccess(response.introScreen));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleIntroScreenListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleIntroScreenListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const IntroScreenSlice = createSlice({
  name: 'introScreen',
  initialState,
  reducers: {
    setIntroScreenListData(state, action) {
      state.singleIntroScreenState.data = action.payload;
    },
    updateIntroScreenListData(state, action) {
      const oldData = state.singleIntroScreenState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleIntroScreenState.data = newData;
      } else {
        state.singleIntroScreenState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditIntroScreenListStart(state) {
      state.singleIntroScreenState.loading = true;
      state.singleIntroScreenState.error = null;
    },
    addEditIntroScreenListSuccess(state) {
      state.singleIntroScreenState.loading = false;
      state.singleIntroScreenState.error = null;
    },
    addEditIntroScreenListFailure(state, action) {
      state.singleIntroScreenState.loading = false;
      state.singleIntroScreenState.error = action.payload;
    },

    //list event

    fetchIntroScreenListStart(state) {
      state.introScreenList.loading = true;
      state.introScreenList.error = null;
    },
    fetchIntroScreenListSuccess(state, action) {
      state.introScreenList.loading = false;
      const { data, totalCount } = action.payload;
      state.introScreenList.data = data;
      state.introScreenList.pagination.totalCount = totalCount;
      state.introScreenList.error = null;
    },
    fetchIntroScreenListFailure(state, action) {
      state.introScreenList.loading = false;
      state.introScreenList.error = action.payload;
    },
    fetchSingleIntroScreenListStart(state) {
      state.singleIntroScreenState.loading = true;
      state.singleIntroScreenState.error = null;
    },
    fetchSingleIntroScreenListSuccess(state, action) {
      state.singleIntroScreenState.loading = false;
      state.singleIntroScreenState.data = action.payload;
      state.singleIntroScreenState.error = null;
    },
    fetchSingleIntroScreenListFailure(state, action) {
      state.singleIntroScreenState.loading = false;
      state.singleIntroScreenState.error = action.payload;
    },
    fetchIntroScreenExportLoading(state, action) {
      state.introScreenList.loading = action.payload;
    }
  }
});

export const {
  addEditIntroScreenListStart,
  addEditIntroScreenListSuccess,
  addEditIntroScreenListFailure,
  setIntroScreenListData,
  updateIntroScreenListData,

  fetchIntroScreenListStart,
  fetchIntroScreenListSuccess,
  fetchIntroScreenExportLoading,
  fetchIntroScreenListFailure,
  fetchSingleIntroScreenListStart,
  fetchSingleIntroScreenListSuccess,
  fetchSingleIntroScreenListFailure
} = IntroScreenSlice.actions;
export default IntroScreenSlice.reducer;
