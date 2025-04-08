import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventSpeaking = BaseModel & {
  name?: string;
  sequence?: number;
  logoImage?: string;
  eventId?: string;
  subEventId?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventSpeakingList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventSpeaking[]>,
  singleEventSpeakingState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventSpeaking | null>
};

export const addEditEventSpeakingList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'speaking-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        eventSpeaking: {
          singleEventSpeakingState: { data }
        }
      } = getState();

      dispatch(addEditEventSpeakingListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        eventId: data.eventId,
        subEventId: data.subEventId,
        active: data.active,
        logoImage: data.logoImage,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/event-speaking/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/event-speaking/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventSpeakingListSuccess());
        dispatch(fetchEventSpeakingList({ subEventId: data.subEventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventSpeakingListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventSpeakingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventSpeakingList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    subEventId?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'speaking-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subEventId } =
        input || {};

      dispatch(fetchEventSpeakingListStart());

      const response = await fetchApi(
        `/event-speaking/all/${subEventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventSpeakingListSuccess({
              data: response.monthlyEventSpeakingList,
              totalCount: response.totalMonthlyEventSpeaking
            })
          );
        } else {
          dispatch(fetchEventSpeakingExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventSpeakingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEventSpeakingList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'speaking-event/fetchSingleEventSpeakingList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventSpeakingListStart());
      const response = await fetchApi(`/event-speaking/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventSpeakingListSuccess(response.eventSpeakingtData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventSpeakingListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventSpeakingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const eventSpeakingSlice = createSlice({
  name: 'eventSpeaking',
  initialState,
  reducers: {
    setEventSpeakingListData(state, action) {
      state.singleEventSpeakingState.data = action.payload;
    },
    updateEventSpeakingListData(state, action) {
      const oldData = state.singleEventSpeakingState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventSpeakingState.data = newData;
      } else {
        state.singleEventSpeakingState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventSpeakingListStart(state) {
      state.singleEventSpeakingState.loading = true;
      state.singleEventSpeakingState.error = null;
    },
    addEditEventSpeakingListSuccess(state) {
      state.singleEventSpeakingState.loading = false;
      state.singleEventSpeakingState.error = null;
    },
    addEditEventSpeakingListFailure(state, action) {
      state.singleEventSpeakingState.loading = false;
      state.singleEventSpeakingState.error = action.payload;
    },

    //list event

    fetchEventSpeakingListStart(state) {
      state.eventSpeakingList.loading = true;
      state.eventSpeakingList.error = null;
    },
    fetchEventSpeakingListSuccess(state, action) {
      state.eventSpeakingList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventSpeakingList.data = data;
      state.eventSpeakingList.pagination.totalCount = totalCount;
      state.eventSpeakingList.error = null;
    },
    fetchEventSpeakingListFailure(state, action) {
      state.eventSpeakingList.loading = false;
      state.eventSpeakingList.error = action.payload;
    },
    fetchSingleEventSpeakingListStart(state) {
      state.singleEventSpeakingState.loading = true;
      state.singleEventSpeakingState.error = null;
    },
    fetchSingleEventSpeakingListSuccess(state, action) {
      state.singleEventSpeakingState.loading = false;
      state.singleEventSpeakingState.data = action.payload;
      state.singleEventSpeakingState.error = null;
    },
    fetchSingleEventSpeakingListFailure(state, action) {
      state.singleEventSpeakingState.loading = false;
      state.singleEventSpeakingState.error = action.payload;
    },
    fetchEventSpeakingExportLoading(state, action) {
      state.eventSpeakingList.loading = action.payload;
    }
  }
});

export const {
  addEditEventSpeakingListStart,
  addEditEventSpeakingListFailure,
  addEditEventSpeakingListSuccess,
  setEventSpeakingListData,
  updateEventSpeakingListData,

  fetchEventSpeakingListFailure,
  fetchEventSpeakingListSuccess,
  fetchEventSpeakingListStart,
  fetchEventSpeakingExportLoading,
  fetchSingleEventSpeakingListStart,
  fetchSingleEventSpeakingListFailure,
  fetchSingleEventSpeakingListSuccess
} = eventSpeakingSlice.actions;
export default eventSpeakingSlice.reducer;
