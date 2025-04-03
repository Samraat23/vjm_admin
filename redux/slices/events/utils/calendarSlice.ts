import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Content } from 'next/font/google';

export type IEventCalendar = BaseModel & {
  name?: string;
  sequence?: number;
  startDateTime?: string;
  endDateTime?: string;
  eventId?: string;
  content?: {
    title: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventCalendarList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventCalendar[]>,
  singleEventCalendarState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventCalendar | null>
};

export const addEditEventCalendarList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        eventCalendar: {
          singleEventCalendarState: { data }
        }
      } = getState();

      dispatch(addEditEventCalendarListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        startDateTime: data.startDateTime,
        endDateTime: data.endDateTime,

        Content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/monthly-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/monthly-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventCalendarListSuccess());
        dispatch(fetchEventCalendarList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventCalendarListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventCalendarListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventCalendarList = createAsyncThunk<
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
  'monthly-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchEventCalendarListStart());

      const response = await fetchApi(
        `/monthly-events/all?page=${page || 1}&limit=${pageSize || 5}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventCalendarListSuccess({
              data: response.eventUpcomingProgramList,
              totalCount: response.totalEventsUpcoming
            })
          );
        } else {
          dispatch(fetchEventCalendarExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventCalendarListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEventCalendarList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventCalendarListStart());
      const response = await fetchApi(`/monthly-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleEventCalendarListSuccess(response.SliderEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventCalendarListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventCalendarListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const eventCalendarSlice = createSlice({
  name: 'eventUpcomingProgram',
  initialState,
  reducers: {
    setEventCalendarListData(state, action) {
      state.singleEventCalendarState.data = action.payload;
    },
    updateEventCalendarListData(state, action) {
      const oldData = state.singleEventCalendarState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventCalendarState.data = newData;
      } else {
        state.singleEventCalendarState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventCalendarListStart(state) {
      state.singleEventCalendarState.loading = true;
      state.singleEventCalendarState.error = null;
    },
    addEditEventCalendarListSuccess(state) {
      state.singleEventCalendarState.loading = false;
      state.singleEventCalendarState.error = null;
    },
    addEditEventCalendarListFailure(state, action) {
      state.singleEventCalendarState.loading = false;
      state.singleEventCalendarState.error = action.payload;
    },

    //list event

    fetchEventCalendarListStart(state) {
      state.eventCalendarList.loading = true;
      state.eventCalendarList.error = null;
    },
    fetchEventCalendarListSuccess(state, action) {
      state.eventCalendarList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventCalendarList.data = data;
      state.eventCalendarList.pagination.totalCount = totalCount;
      state.eventCalendarList.error = null;
    },
    fetchEventCalendarListFailure(state, action) {
      state.eventCalendarList.loading = false;
      state.eventCalendarList.error = action.payload;
    },
    fetchSingleEventCalendarListStart(state) {
      state.singleEventCalendarState.loading = true;
      state.singleEventCalendarState.error = null;
    },
    fetchSingleEventCalendarListSuccess(state, action) {
      state.singleEventCalendarState.loading = false;
      state.singleEventCalendarState.data = action.payload;
      state.singleEventCalendarState.error = null;
    },
    fetchSingleEventCalendarListFailure(state, action) {
      state.singleEventCalendarState.loading = false;
      state.singleEventCalendarState.error = action.payload;
    },
    fetchEventCalendarExportLoading(state, action) {
      state.eventCalendarList.loading = action.payload;
    }
  }
});

export const {
  addEditEventCalendarListStart,
  addEditEventCalendarListFailure,
  addEditEventCalendarListSuccess,
  setEventCalendarListData,
  updateEventCalendarListData,

  fetchEventCalendarListFailure,
  fetchEventCalendarListSuccess,
  fetchEventCalendarListStart,
  fetchEventCalendarExportLoading,
  fetchSingleEventCalendarListStart,
  fetchSingleEventCalendarListFailure,
  fetchSingleEventCalendarListSuccess
} = eventCalendarSlice.actions;
export default eventCalendarSlice.reducer;
