import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { date } from 'zod';

export type IMeditationEvent = BaseModel & {
  name?: string;
  slug?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
    eventLocation?: {
      en?: string;
      hi?: string;
    };
  };
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
};

const initialState = {
  meditationEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMeditationEvent[]>,
  singleMeditationEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMeditationEvent | null>
};

export const addEditMeditationEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationEvents: {
          singleMeditationEventState: { data }
        }
      } = getState();

      dispatch(addEditMeditationEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        slug: data.slug,
        sequence: data.sequence,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        active: data.active,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-events-list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/meditation-events-list/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditMeditationEventListSuccess());
        dispatch(fetchMeditationEventList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditMeditationEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMeditationEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMeditationEventList = createAsyncThunk<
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
  'meditation-event/fetchMeditationEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchMeditationEventListStart());

      const response = await fetchApi(
        `/meditation-events-list/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchMeditationEventListSuccess({
              data: response.meditationEventList,
              totalCount: response.totalMeditationEvents
            })
          );
        } else {
          dispatch(fetchMeditationEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchMeditationEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleMeditationEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/fetchSingleMeditationEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleMeditationEventListStart());
      const response = await fetchApi(
        `/meditation-events-list/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleMeditationEventListSuccess(response.meditationEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleMeditationEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleMeditationEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationEventSlice = createSlice({
  name: 'meditationEvents',
  initialState,
  reducers: {
    setMeditationEventListData(state, action) {
      state.singleMeditationEventState.data = action.payload;
    },
    updateMeditationEventListData(state, action) {
      const oldData = state.singleMeditationEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleMeditationEventState.data = newData;
      } else {
        state.singleMeditationEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMeditationEventListStart(state) {
      state.singleMeditationEventState.loading = true;
      state.singleMeditationEventState.error = null;
    },
    addEditMeditationEventListSuccess(state) {
      state.singleMeditationEventState.loading = false;
      state.singleMeditationEventState.error = null;
    },
    addEditMeditationEventListFailure(state, action) {
      state.singleMeditationEventState.loading = false;
      state.singleMeditationEventState.error = action.payload;
    },
    fetchMeditationEventListStart(state) {
      state.meditationEventList.loading = true;
      state.meditationEventList.error = null;
    },
    fetchMeditationEventListSuccess(state, action) {
      state.meditationEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.meditationEventList.data = data;
      state.meditationEventList.pagination.totalCount = totalCount;
      state.meditationEventList.error = null;
    },
    fetchMeditationEventListFailure(state, action) {
      state.meditationEventList.loading = false;
      state.meditationEventList.error = action.payload;
    },
    fetchSingleMeditationEventListStart(state) {
      state.singleMeditationEventState.loading = true;
      state.singleMeditationEventState.error = null;
    },
    fetchSingleMeditationEventListSuccess(state, action) {
      state.singleMeditationEventState.loading = false;
      state.singleMeditationEventState.data = action.payload;
      state.singleMeditationEventState.error = null;
    },
    fetchSingleMeditationEventListFailure(state, action) {
      state.singleMeditationEventState.loading = false;
      state.singleMeditationEventState.error = action.payload;
    },
    fetchMeditationEventExportLoading(state, action) {
      state.meditationEventList.loading = action.payload;
    }
  }
});

export const {
  setMeditationEventListData,
  updateMeditationEventListData,
  addEditMeditationEventListStart,
  addEditMeditationEventListSuccess,
  addEditMeditationEventListFailure,
  fetchMeditationEventListStart,
  fetchMeditationEventListSuccess,
  fetchMeditationEventListFailure,
  fetchSingleMeditationEventListStart,
  fetchSingleMeditationEventListSuccess,
  fetchSingleMeditationEventListFailure,
  fetchMeditationEventExportLoading
} = meditationEventSlice.actions;
export default meditationEventSlice.reducer;
