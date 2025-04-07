import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventSchedule = BaseModel & {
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
    location: {
      en?: string;
      hi?: string;
    };
    dateTime?: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventScheduleList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventSchedule[]>,
  singleEventScheduleState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventSchedule | null>
};

export const addEditEventScheduleList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'schedule-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        eventSchedule: {
          singleEventScheduleState: { data }
        }
      } = getState();

      dispatch(addEditEventScheduleListStart());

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
      console.log('reqData Schedule', reqData);

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/event-schedule/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/event-schedule/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventScheduleListSuccess());
        dispatch(fetchEventScheduleList({ subEventId: data.subEventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventScheduleListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventScheduleListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventScheduleList = createAsyncThunk<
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
  'schedule-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subEventId } =
        input || {};

      dispatch(fetchEventScheduleListStart());

      const response = await fetchApi(
        `/event-schedule/all/${subEventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventScheduleListSuccess({
              data: response.monthlySubEventScheduleList,
              totalCount: response.totalMonthlyEventSchedule
            })
          );
        } else {
          dispatch(fetchEventScheduleExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventScheduleListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEventScheduleList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'schedule-event/fetchSingleEventSchedu',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventScheduleListStart());
      const response = await fetchApi(`/event-schedule/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventScheduleListSuccess(response.subEventScheduletData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventScheduleListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventScheduleListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const eventScheduleSlice = createSlice({
  name: 'eventSchedule',
  initialState,
  reducers: {
    setEventScheduleListData(state, action) {
      state.singleEventScheduleState.data = action.payload;
    },
    updateEventScheduleListData(state, action) {
      const oldData = state.singleEventScheduleState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventScheduleState.data = newData;
      } else {
        state.singleEventScheduleState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventScheduleListStart(state) {
      state.singleEventScheduleState.loading = true;
      state.singleEventScheduleState.error = null;
    },
    addEditEventScheduleListSuccess(state) {
      state.singleEventScheduleState.loading = false;
      state.singleEventScheduleState.error = null;
    },
    addEditEventScheduleListFailure(state, action) {
      state.singleEventScheduleState.loading = false;
      state.singleEventScheduleState.error = action.payload;
    },

    //list event

    fetchEventScheduleListStart(state) {
      state.eventScheduleList.loading = true;
      state.eventScheduleList.error = null;
    },
    fetchEventScheduleListSuccess(state, action) {
      state.eventScheduleList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventScheduleList.data = data;
      state.eventScheduleList.pagination.totalCount = totalCount;
      state.eventScheduleList.error = null;
    },
    fetchEventScheduleListFailure(state, action) {
      state.eventScheduleList.loading = false;
      state.eventScheduleList.error = action.payload;
    },
    fetchSingleEventScheduleListStart(state) {
      state.singleEventScheduleState.loading = true;
      state.singleEventScheduleState.error = null;
    },
    fetchSingleEventScheduleListSuccess(state, action) {
      state.singleEventScheduleState.loading = false;
      state.singleEventScheduleState.data = action.payload;
      state.singleEventScheduleState.error = null;
    },
    fetchSingleEventScheduleListFailure(state, action) {
      state.singleEventScheduleState.loading = false;
      state.singleEventScheduleState.error = action.payload;
    },
    fetchEventScheduleExportLoading(state, action) {
      state.eventScheduleList.loading = action.payload;
    }
  }
});

export const {
  addEditEventScheduleListStart,
  addEditEventScheduleListFailure,
  addEditEventScheduleListSuccess,
  setEventScheduleListData,
  updateEventScheduleListData,

  fetchEventScheduleListFailure,
  fetchEventScheduleListSuccess,
  fetchEventScheduleListStart,
  fetchEventScheduleExportLoading,
  fetchSingleEventScheduleListStart,
  fetchSingleEventScheduleListFailure,
  fetchSingleEventScheduleListSuccess
} = eventScheduleSlice.actions;
export default eventScheduleSlice.reducer;
