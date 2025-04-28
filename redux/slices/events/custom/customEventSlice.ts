import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { date } from 'zod';

export type ICustomEvent = BaseModel & {
  name?: string;
  slug?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  eventType?: 'annually' | 'meditation' | 'special';
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
};

const initialState = {
  customEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<ICustomEvent[]>,
  singleCustomEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ICustomEvent | null>
};

export const addEditCustomEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        customEvents: {
          singleCustomEventState: { data }
        }
      } = getState();

      dispatch(addEditCustomEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        slug: data.slug,
        name: data.name,
        sequence: data.sequence,
        eventType: data.eventType,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        active: data.active
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/events/custom/list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/events/custom/list/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditCustomEventListSuccess());
        dispatch(fetchCustomEventList({ eventType: data?.eventType }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditCustomEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditCustomEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCustomEventList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    eventType?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'custom-event/fetchCustomEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventType } =
        input || {};

      dispatch(fetchCustomEventListStart());

      const response = await fetchApi(
        `/events/custom/list/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}&eventType=${
          eventType || 'annually'
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchCustomEventListSuccess({
              data: response.customEventList,
              totalCount: response.totalCustomEvents
            })
          );
        } else {
          dispatch(fetchCustomEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchCustomEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleCustomEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event/fetchSingleCustomEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleCustomEventListStart());
      const response = await fetchApi(`/events/custom/list/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleCustomEventListSuccess(response.customEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleCustomEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleCustomEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const customEventSlice = createSlice({
  name: 'customEvents',
  initialState,
  reducers: {
    setCustomEventListData(state, action) {
      state.singleCustomEventState.data = action.payload;
    },
    updateCustomEventListData(state, action) {
      const oldData = state.singleCustomEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleCustomEventState.data = newData;
      } else {
        state.singleCustomEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditCustomEventListStart(state) {
      state.singleCustomEventState.loading = true;
      state.singleCustomEventState.error = null;
    },
    addEditCustomEventListSuccess(state) {
      state.singleCustomEventState.loading = false;
      state.singleCustomEventState.error = null;
    },
    addEditCustomEventListFailure(state, action) {
      state.singleCustomEventState.loading = false;
      state.singleCustomEventState.error = action.payload;
    },
    fetchCustomEventListStart(state) {
      state.customEventList.loading = true;
      state.customEventList.error = null;
    },
    fetchCustomEventListSuccess(state, action) {
      state.customEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.customEventList.data = data;
      state.customEventList.pagination.totalCount = totalCount;
      state.customEventList.error = null;
    },
    fetchCustomEventListFailure(state, action) {
      state.customEventList.loading = false;
      state.customEventList.error = action.payload;
    },
    fetchSingleCustomEventListStart(state) {
      state.singleCustomEventState.loading = true;
      state.singleCustomEventState.error = null;
    },
    fetchSingleCustomEventListSuccess(state, action) {
      state.singleCustomEventState.loading = false;
      state.singleCustomEventState.data = action.payload;
      state.singleCustomEventState.error = null;
    },
    fetchSingleCustomEventListFailure(state, action) {
      state.singleCustomEventState.loading = false;
      state.singleCustomEventState.error = action.payload;
    },
    fetchCustomEventExportLoading(state, action) {
      state.customEventList.loading = action.payload;
    }
  }
});

export const {
  setCustomEventListData,
  updateCustomEventListData,
  addEditCustomEventListStart,
  addEditCustomEventListSuccess,
  addEditCustomEventListFailure,
  fetchCustomEventListStart,
  fetchCustomEventListSuccess,
  fetchCustomEventListFailure,
  fetchSingleCustomEventListStart,
  fetchSingleCustomEventListSuccess,
  fetchSingleCustomEventListFailure,
  fetchCustomEventExportLoading
} = customEventSlice.actions;
export default customEventSlice.reducer;
