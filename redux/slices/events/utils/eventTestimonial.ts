import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventTestimonial = BaseModel & {
  name?: string;
  sequence?: number;
  eventId?: string;
  link?: string;
  content?: {
    testifier: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventTestimonialList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventTestimonial[]>,
  singleEventTestimonialState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventTestimonial | null>
};

export const addEditEventTestimonialList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        //store name
        eventTestimonial: {
          singleEventTestimonialState: { data }
        }
      } = getState();

      dispatch(addEditEventTestimonialListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        link: data.link,

        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/testimonial-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/testimonial-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventTestimonialListSuccess());
        dispatch(fetchEventTestomonialList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventTestimonialListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventTestimonialListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventTestomonialList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    eventId?: string;

    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'testimonial-events/fetchEventTestomonialList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchEventTestomonialListStart());

      const response = await fetchApi(
        `/testimonial-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventTestomonialListSuccess({
              data: response.testimonialEventList,
              totalCount: response.totalTestimonialEvents
            })
          );
        } else {
          dispatch(fetchEventTestimonialExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventTestomonialListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleTestimonialList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'testimonial-events/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventTestimonialListStart());
      const response = await fetchApi(`/testimonial-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventTestimonialListSuccess(response.testimonialEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventTestimonialListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventTestimonialListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const EventTestimonialSlice = createSlice({
  name: 'eventFaq',
  initialState,
  reducers: {
    setEventTestimonialListData(state, action) {
      state.singleEventTestimonialState.data = action.payload;
    },
    updateEventTestimonialListData(state, action) {
      const oldData = state.singleEventTestimonialState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventTestimonialState.data = newData;
      } else {
        state.singleEventTestimonialState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventTestimonialListStart(state) {
      state.singleEventTestimonialState.loading = true;
      state.singleEventTestimonialState.error = null;
    },
    addEditEventTestimonialListSuccess(state) {
      state.singleEventTestimonialState.loading = false;
      state.singleEventTestimonialState.error = null;
    },
    addEditEventTestimonialListFailure(state, action) {
      state.singleEventTestimonialState.loading = false;
      state.singleEventTestimonialState.error = action.payload;
    },

    //list event

    fetchEventTestomonialListStart(state) {
      state.eventTestimonialList.loading = true;
      state.eventTestimonialList.error = null;
    },
    fetchEventTestomonialListSuccess(state, action) {
      state.eventTestimonialList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventTestimonialList.data = data;
      state.eventTestimonialList.pagination.totalCount = totalCount;
      state.eventTestimonialList.error = null;
    },
    fetchEventTestomonialListFailure(state, action) {
      state.eventTestimonialList.loading = false;
      state.eventTestimonialList.error = action.payload;
    },
    fetchSingleEventTestimonialListStart(state) {
      state.singleEventTestimonialState.loading = true;
      state.singleEventTestimonialState.error = null;
    },
    fetchSingleEventTestimonialListSuccess(state, action) {
      state.singleEventTestimonialState.loading = false;
      state.singleEventTestimonialState.data = action.payload;
      state.singleEventTestimonialState.error = null;
    },
    fetchSingleEventTestimonialListFailure(state, action) {
      state.singleEventTestimonialState.loading = false;
      state.singleEventTestimonialState.error = action.payload;
    },
    fetchEventTestimonialExportLoading(state, action) {
      state.eventTestimonialList.loading = action.payload;
    }
  }
});

export const {
  addEditEventTestimonialListStart,
  addEditEventTestimonialListSuccess,
  addEditEventTestimonialListFailure,
  setEventTestimonialListData,
  updateEventTestimonialListData,

  fetchEventTestomonialListStart,
  fetchEventTestomonialListSuccess,
  fetchEventTestimonialExportLoading,
  fetchEventTestomonialListFailure,
  fetchSingleEventTestimonialListStart,
  fetchSingleEventTestimonialListSuccess,
  fetchSingleEventTestimonialListFailure
} = EventTestimonialSlice.actions;
export default EventTestimonialSlice.reducer;
