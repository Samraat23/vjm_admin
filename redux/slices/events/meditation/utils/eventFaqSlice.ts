import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventFaq = BaseModel & {
  name?: string;
  sequence?: number;
  eventId?: string;
  content?: {
    question?: {
      en?: string;
      hi?: string;
    };
    answer: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventFaqList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventFaq[]>,
  singleEventFaqState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventFaq | null>
};

export const addEditEventFaqList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        //store name
        eventFaq: {
          singleEventFaqState: { data }
        }
      } = getState();

      dispatch(addEditEventFaqListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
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
        response = await fetchApi('/meditation-event-faq/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/meditation-event-faq/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventFaqListSuccess());
        dispatch(fetchEventFaqList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventFaqListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventFaqList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    eventId?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'faq-events/fetchEventFaqList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchEventFaqListStart());

      const response = await fetchApi(
        `/meditation-event-faq/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventFaqListSuccess({
              data: response.faqEventList,
              totalCount: response.totalFAQs
            })
          );
        } else {
          dispatch(fetchEventFaqExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleFaqList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'faq-events/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventFaqListStart());
      const response = await fetchApi(`/meditation-event-faq/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleEventFaqListSuccess(response.faqEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventFaqListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const EventFaqSlice = createSlice({
  name: 'eventFaq',
  initialState,
  reducers: {
    setEventFaqListData(state, action) {
      state.singleEventFaqState.data = action.payload;
    },
    updateEventFaqListData(state, action) {
      const oldData = state.singleEventFaqState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventFaqState.data = newData;
      } else {
        state.singleEventFaqState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventFaqListStart(state) {
      state.singleEventFaqState.loading = true;
      state.singleEventFaqState.error = null;
    },
    addEditEventFaqListSuccess(state) {
      state.singleEventFaqState.loading = false;
      state.singleEventFaqState.error = null;
    },
    addEditEventFaqListFailure(state, action) {
      state.singleEventFaqState.loading = false;
      state.singleEventFaqState.error = action.payload;
    },

    //list event

    fetchEventFaqListStart(state) {
      state.eventFaqList.loading = true;
      state.eventFaqList.error = null;
    },
    fetchEventFaqListSuccess(state, action) {
      state.eventFaqList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventFaqList.data = data;
      state.eventFaqList.pagination.totalCount = totalCount;
      state.eventFaqList.error = null;
    },
    fetchEventFaqListFailure(state, action) {
      state.eventFaqList.loading = false;
      state.eventFaqList.error = action.payload;
    },
    fetchSingleEventFaqListStart(state) {
      state.singleEventFaqState.loading = true;
      state.singleEventFaqState.error = null;
    },
    fetchSingleEventFaqListSuccess(state, action) {
      state.singleEventFaqState.loading = false;
      state.singleEventFaqState.data = action.payload;
      state.singleEventFaqState.error = null;
    },
    fetchSingleEventFaqListFailure(state, action) {
      state.singleEventFaqState.loading = false;
      state.singleEventFaqState.error = action.payload;
    },
    fetchEventFaqExportLoading(state, action) {
      state.eventFaqList.loading = action.payload;
    }
  }
});

export const {
  addEditEventFaqListStart,
  addEditEventFaqListSuccess,
  addEditEventFaqListFailure,
  setEventFaqListData,
  updateEventFaqListData,

  fetchEventFaqListStart,
  fetchEventFaqListSuccess,
  fetchEventFaqListFailure,
  fetchEventFaqExportLoading,
  fetchSingleEventFaqListStart,
  fetchSingleEventFaqListSuccess,
  fetchSingleEventFaqListFailure
} = EventFaqSlice.actions;
export default EventFaqSlice.reducer;
