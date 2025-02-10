import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchApi } from '@/services/utlis/fetchApi';

import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { toast } from 'sonner';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { RootState } from '@/redux/store';

export type IPublisher = BaseModel & {
  _id?: string;
  name?: string;
  slug?: string;
  title?: {
    en: string;
    hi: string;
  };
  active?: boolean;
};

const initialState = {
  publisherListState: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPublisher[]>,
  singlePublisherState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPublisher | null>,
  currentPublisherState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPublisher | null>
};

export const fetchPublisherList = createAsyncThunk<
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
  'publisher/fetchPublisherList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      console.log('The page and pageSize value is:', page, pageSize);
      dispatch(fetchPublisherStart());
      const response = await fetchApi(
        `/publication/publisher/all?page=${page || 1}&limit=${
          pageSize || 10
        }&text=${keyword || ''}&field=${field || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      // Check if the API response is valid and has the expected data
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPublisherListSuccess({
              data: response.PublishersData,
              totalCount: response.totalCount
            })
          );
        } else {
          dispatch(fetchPublisherListLoading(false));
        }
        return response;
      } else {
        // Handle response with no status or an error
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPublisherFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);
export const addEditPublisher = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publisher/add',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publishers: {
          singlePublisherState: { data }
        }
      } = getState();

      dispatch(addEditPublisherStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      console.log('this is a data', data);

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        slug: data.slug,
        active: data.active,
        title: data.title ? JSON.stringify(data.title) : null
      };
      console.log('kbchbasb', reqData);
      // Append only defined fields to FormData
      Object.entries(reqData).forEach(([key, value]) => {
        console.log('reqData', key, value);
        if (value !== undefined && value !== null) {
          console.log('reqData 2');
          formData.append(key, value as string | Blob);
          console.log('reqData 3', formData);
        }
      });
      console.log('kbchbasb 2', formData);

      let response;
      if (!entityId) {
        response = await fetchApi('/publication/publisher/new', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/publication/publisher/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      console.log('opData', response);
      if (response?.success) {
        dispatch(addEditPublisherSuccess());
        dispatch(fetchPublisherList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditPublisherFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPublisherFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);
export const fetchSinglePublisher = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publishers/getsinglepublisher',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePublisherStart());
      const response = await fetchApi(
        `/publication/publisher/single/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSinglePublisherSuccess(response?.publisherdata));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePublisherFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePublisherFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const deletePublisher = createAsyncThunk<
  any,
  string,
  { state: RootState }
>('publisher/delete', async (id, { dispatch }) => {
  dispatch(deletePublisherStart());
  try {
    const response = await fetchApi(`/publication/publisher/delete/${id}`, {
      method: 'DELETE'
    });
    if (response.success) {
      dispatch(deletePublisherSuccess(id));
      dispatch(fetchPublisherList());
      toast.success('Publisher deleted successfuly');
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      toast.error(errorMsg);
      dispatch(deletePublisherFailure(errorMsg));
    }
  } catch (error: any) {
    dispatch(
      deletePublisherFailure(error.message || 'Failed to delete publisher')
    );
    toast.error(error.message);
  }
});

const publisherSlice = createSlice({
  name: 'publishers',
  initialState,
  reducers: {
    fetchPublisherStart(state) {
      state.publisherListState.loading = true;
      state.publisherListState.error = null;
    },
    fetchPublisherListSuccess(state, action) {
      state.publisherListState.loading = false;
      const { data, totalCount } = action.payload;
      state.publisherListState.data = data;
      state.publisherListState.pagination.totalCount = totalCount;
      state.publisherListState.error = null;
    },
    fetchPublisherFailure(state, action) {
      state.publisherListState.loading = false;
      state.publisherListState.error = action.payload;
    },
    fetchPublisherListLoading(state, action) {
      state.publisherListState.loading = action.payload;
    },
    setPublisherData(state, action) {
      state.singlePublisherState.data = action.payload;
    },
    updatePublisherData(state, action) {
      const oldData = state.singlePublisherState.data;

      const keyFirst = Object.keys(action.payload)[0];
      console.log('jnckjan', keyFirst);
      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        console.log('jnckjan 3', newData);
        state.singlePublisherState.data = newData;
      } else {
        state.singlePublisherState.data = { ...oldData, ...action.payload };
      }
    },
    addEditPublisherStart(state) {
      state.singlePublisherState.loading = true;
      state.singlePublisherState.error = null;
    },
    addEditPublisherSuccess(state) {
      state.singlePublisherState.loading = false;
      state.singlePublisherState.error = null;
    },
    addEditPublisherFailure(state, action) {
      state.singlePublisherState.loading = false;
      state.singlePublisherState.error = action.payload;
    },
    fetchSinglePublisherStart(state) {
      state.singlePublisherState.loading = true;
      state.singlePublisherState.error = null;
    },
    fetchSinglePublisherSuccess(state, action) {
      state.singlePublisherState.loading = false;
      state.singlePublisherState.data = action.payload;
      state.singlePublisherState.error = null;
    },
    fetchSinglePublisherFailure(state, action) {
      state.singlePublisherState.loading = false;
      state.singlePublisherState.error = action.payload;
    },
    deletePublisherStart(state) {
      state.singlePublisherState.loading = true;
      state.singlePublisherState.error = null;
    },
    deletePublisherSuccess(state, action) {
      state.singlePublisherState.loading = false;
    },
    deletePublisherFailure(state, action) {
      state.singlePublisherState.loading = false;
      state.singlePublisherState.error = action.payload;
    }
  }
});

export const {
  fetchPublisherStart,
  fetchPublisherListSuccess,
  fetchPublisherFailure,
  fetchPublisherListLoading,
  addEditPublisherStart,
  addEditPublisherSuccess,
  addEditPublisherFailure,
  setPublisherData,
  updatePublisherData,
  fetchSinglePublisherStart,
  fetchSinglePublisherSuccess,
  fetchSinglePublisherFailure,
  deletePublisherStart,
  deletePublisherFailure,
  deletePublisherSuccess
} = publisherSlice.actions;

export default publisherSlice.reducer;
