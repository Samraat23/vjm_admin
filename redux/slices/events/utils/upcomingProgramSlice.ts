import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventUpcomingProgram = BaseModel & {
  name?: string;
  sequence?: number;
  link?: string;
  dateTime?: string;
  eventId?: string;
  program?: {
    title: {
      en?: string;
      hi?: string;
    };
    location: {
      en?: string;
      hi?: string;
    };
    date: {
      en?: string;
      hi?: string;
    };
    time: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventUpcomingProgramList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventUpcomingProgram[]>,
  singleEventUpcomingState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventUpcomingProgram | null>
};

export const addEditEventUpcomingProgramList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'upcoming-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        eventUpcomingProgram: {
          singleEventUpcomingState: { data }
        }
      } = getState();

      dispatch(addEditEventUpcomingListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        dateTime: data.dateTime,
        link: data.link,
        // sliderImage: data.sliderImage,
        program: data.program ? JSON.stringify(data.program) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/upcoming-program-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/upcoming-program-events/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditEventUpcomingListSuccess());
        dispatch(fetchEventUpcomingList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventUpcomingListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventUpcomingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventUpcomingList = createAsyncThunk<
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
  'upcoming-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchEventUpcomingListStart());

      const response = await fetchApi(
        `/upcoming-program-events/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventUpcomingListSuccess({
              data: response.upcomingProgramList,
              totalCount: response.totalUpcomingPrograms
            })
          );
        } else {
          dispatch(fetchEventUpcomingExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventUpcomingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEventUpcomingProgramList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventUpcomingListStart());
      const response = await fetchApi(
        `/upcoming-program-events/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleEventUpcomingListSuccess(response.upcomingProgramData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventUpcomingListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventUpcomingListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const EventUpcomingSlice = createSlice({
  name: 'eventUpcomingProgram',
  initialState,
  reducers: {
    setEventUpcomingListData(state, action) {
      state.singleEventUpcomingState.data = action.payload;
    },
    updateEventUpcomingListData(state, action) {
      const oldData = state.singleEventUpcomingState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventUpcomingState.data = newData;
      } else {
        state.singleEventUpcomingState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventUpcomingListStart(state) {
      state.singleEventUpcomingState.loading = true;
      state.singleEventUpcomingState.error = null;
    },
    addEditEventUpcomingListSuccess(state) {
      state.singleEventUpcomingState.loading = false;
      state.singleEventUpcomingState.error = null;
    },
    addEditEventUpcomingListFailure(state, action) {
      state.singleEventUpcomingState.loading = false;
      state.singleEventUpcomingState.error = action.payload;
    },

    //list event

    fetchEventUpcomingListStart(state) {
      state.eventUpcomingProgramList.loading = true;
      state.eventUpcomingProgramList.error = null;
    },
    fetchEventUpcomingListSuccess(state, action) {
      state.eventUpcomingProgramList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventUpcomingProgramList.data = data;
      state.eventUpcomingProgramList.pagination.totalCount = totalCount;
      state.eventUpcomingProgramList.error = null;
    },
    fetchEventUpcomingListFailure(state, action) {
      state.eventUpcomingProgramList.loading = false;
      state.eventUpcomingProgramList.error = action.payload;
    },
    fetchSingleEventUpcomingListStart(state) {
      state.singleEventUpcomingState.loading = true;
      state.singleEventUpcomingState.error = null;
    },
    fetchSingleEventUpcomingListSuccess(state, action) {
      state.singleEventUpcomingState.loading = false;
      state.singleEventUpcomingState.data = action.payload;
      state.singleEventUpcomingState.error = null;
    },
    fetchSingleEventUpcomingListFailure(state, action) {
      state.singleEventUpcomingState.loading = false;
      state.singleEventUpcomingState.error = action.payload;
    },
    fetchEventUpcomingExportLoading(state, action) {
      state.eventUpcomingProgramList.loading = action.payload;
    }
  }
});

export const {
  addEditEventUpcomingListStart,
  addEditEventUpcomingListSuccess,
  addEditEventUpcomingListFailure,
  setEventUpcomingListData,
  updateEventUpcomingListData,

  fetchEventUpcomingListStart,
  fetchEventUpcomingListSuccess,
  fetchEventUpcomingListFailure,
  fetchEventUpcomingExportLoading,
  fetchSingleEventUpcomingListStart,
  fetchSingleEventUpcomingListSuccess,
  fetchSingleEventUpcomingListFailure
} = EventUpcomingSlice.actions;
export default EventUpcomingSlice.reducer;
