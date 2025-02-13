import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEnews = BaseModel & {
  name?: string;
  active?: boolean;
  sequence?: number;
  thumbnail_image?: File[] | string;
  download_file?: File[] | string;
  web?: {
    title: {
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
    description: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  enewsList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEnews[]>,
  singleEnewsListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEnews | null>
};

// Enews List Section
export const addEditEnewsList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'enews/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        enews: {
          singleEnewsListState: { data }
        }
      } = getState();

      dispatch(addEditEnewsListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        sequence: data.sequence,
        thumbnail_image: data.thumbnail_image,
        download_file: data.download_file,
        active: data.active
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/publication/enews/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/publication/enews/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditEnewsListSuccess());
        dispatch(fetchEnewsList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEnewsListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEnewsListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEnewsList = createAsyncThunk<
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
  'enews/fetchEnewsList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchEnewsListStart());
      const response = await fetchApi(
        `/publication/enews/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEnewsListSuccess({
              data: response.publicationEnewsList,
              totalCount: response.totalWisdomPublicationEnews
            })
          );
        } else {
          dispatch(fetchEnewsExportLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEnewsListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEnewsList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'enews/getSingleEnewsList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomListStart());
      const response = await fetchApi(`/publication/enews/get/${entityId}`, {
        method: 'GET'
      });
      console.log('this is a Publication data', response);
      if (response?.success) {
        dispatch(fetchSingleWisdomEnewsListSuccess(response.wisdomEnewsData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomEnewsListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomEnewsListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const enewsSlice = createSlice({
  name: 'enews',
  initialState,
  reducers: {
    setEnewsListData(state, action) {
      state.singleEnewsListState.data = action.payload;
    },
    updateEnewsListData(state, action) {
      const oldData = state.singleEnewsListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEnewsListState.data = newData;
      } else {
        state.singleEnewsListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEnewsListStart(state) {
      state.singleEnewsListState.loading = true;
      state.singleEnewsListState.error = null;
    },
    addEditEnewsListSuccess(state) {
      state.singleEnewsListState.loading = false;
      state.singleEnewsListState.error = null;
    },
    addEditEnewsListFailure(state, action) {
      state.singleEnewsListState.loading = false;
      state.singleEnewsListState.error = action.payload;
    },
    fetchEnewsListStart(state) {
      state.enewsList.loading = true;
      state.enewsList.error = null;
    },
    fetchEnewsListSuccess(state, action) {
      state.enewsList.loading = false;
      const { data, totalCount } = action.payload;
      state.enewsList.data = data;
      state.enewsList.pagination.totalCount = totalCount;
      state.enewsList.error = null;
    },
    fetchEnewsListFailure(state, action) {
      state.enewsList.loading = false;
      state.enewsList.error = action.payload;
    },
    fetchSingleWisdomListStart(state) {
      state.singleEnewsListState.loading = true;
      state.singleEnewsListState.error = null;
    },
    fetchSingleWisdomEnewsListSuccess(state, action) {
      state.singleEnewsListState.loading = false;
      state.singleEnewsListState.data = action.payload;
      state.singleEnewsListState.error = null;
    },
    fetchSingleWisdomEnewsListFailure(state, action) {
      state.singleEnewsListState.loading = false;
      state.singleEnewsListState.error = action.payload;
    },
    fetchEnewsExportLoading(state, action) {
      state.enewsList.loading = action.payload;
    }
  }
});

export const {
  setEnewsListData,
  updateEnewsListData,
  addEditEnewsListStart,
  addEditEnewsListSuccess,
  addEditEnewsListFailure,
  fetchEnewsListStart,
  fetchEnewsListSuccess,
  fetchEnewsListFailure,
  fetchSingleWisdomListStart,
  fetchSingleWisdomEnewsListSuccess,
  fetchSingleWisdomEnewsListFailure,
  fetchEnewsExportLoading
} = enewsSlice.actions;
export default enewsSlice.reducer;
