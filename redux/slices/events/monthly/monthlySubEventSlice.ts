import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IMonthlySubEvent = BaseModel & {
  name?: string;
  slug?: string;
  shortDescription?: string;
  sequence?: number;
  eventId?: string;
  link?: string;
  videoLink?: string;
  locationLink?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
  contact?: string;
  startDateTime?: string;
  endDateTime?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
    location?: {
      en?: string;
      hi?: string;
    };
    date?: {
      en?: string;
      hi?: string;
    };
    time?: {
      en?: string;
      hi?: string;
    };
    about?: {
      en?: string;
      hi?: string;
    };
  };
};

const initialState = {
  monthlySubEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMonthlySubEvent[]>,
  singleMonthlySubEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMonthlySubEvent | null>
};

export const addEditMonthlySubEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-sub-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        monthlySubEvents: {
          singleMonthlySubEventState: { data }
        }
      } = getState();

      dispatch(addEditMonthlySubEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        slug: data.slug,
        content: data.content ? JSON.stringify(data.content) : undefined,
        sequence: data.sequence,
        eventId: data.eventId,
        contact: data.contact,
        link: data.link,
        locationLink: data.locationLink,
        videoLink: data.videoLink,
        shortDescription: data.shortDescription,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        startDateTime: data.startDateTime,
        endDateTime: data.endDateTime,
        metaKeywords: data.metaKeywords,
        active: data.active
      };
      console.log('reqData 2', reqData);
      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/monthly-sub-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/monthly-sub-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditMonthlySubEventListSuccess());
        dispatch(fetchMonthlySubEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditMonthlySubEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMonthlySubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMonthlySubEventList = createAsyncThunk<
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
  'monthly-sub-event/fetchMonthlySubEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchMonthlySubEventListStart());

      console.log('The Event Id Value is 1223:', eventId);

      const response = await fetchApi(
        `/monthly-sub-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchMonthlySubEventListSuccess({
              data: response.monthlySubEventList,
              totalCount: response.totalMonthlySubEvents
            })
          );
        } else {
          dispatch(fetchMonthlySubEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchMonthlySubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleMonthlySubEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-sub-event/fetchSingleMonthlySubEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleMonthlySubEventListStart());
      const response = await fetchApi(`/monthly-sub-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleMonthlySubEventListSuccess(response.monthlySubEventData)
        );
        console.log(
          'The Single Monthly Sub Event List Data is:',
          response.MonthlySubEventData
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleMonthlySubEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleMonthlySubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const MonthlySubEventSlice = createSlice({
  name: 'monthlySubEvents',
  initialState,
  reducers: {
    setMonthySubEventListData(state, action) {
      state.singleMonthlySubEventState.data = action.payload;
    },
    updateMonthlySubEventListData(state, action) {
      const oldData = state.singleMonthlySubEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      console.log('keyFirst', keyFirst);

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleMonthlySubEventState.data = newData;
      } else {
        state.singleMonthlySubEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMonthlySubEventListStart(state) {
      state.singleMonthlySubEventState.loading = true;
      state.singleMonthlySubEventState.error = null;
    },
    addEditMonthlySubEventListSuccess(state) {
      state.singleMonthlySubEventState.loading = false;
      state.singleMonthlySubEventState.error = null;
    },
    addEditMonthlySubEventListFailure(state, action) {
      state.singleMonthlySubEventState.loading = false;
      state.singleMonthlySubEventState.error = action.payload;
    },
    fetchMonthlySubEventListStart(state) {
      state.monthlySubEventList.loading = true;
      state.monthlySubEventList.error = null;
    },
    fetchMonthlySubEventListSuccess(state, action) {
      state.monthlySubEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.monthlySubEventList.data = data;
      state.monthlySubEventList.pagination.totalCount = totalCount;
      state.monthlySubEventList.error = null;
    },
    fetchMonthlySubEventListFailure(state, action) {
      state.monthlySubEventList.loading = false;
      state.monthlySubEventList.error = action.payload;
    },
    fetchSingleMonthlySubEventListStart(state) {
      state.singleMonthlySubEventState.loading = true;
      state.singleMonthlySubEventState.error = null;
    },
    fetchSingleMonthlySubEventListSuccess(state, action) {
      state.singleMonthlySubEventState.loading = false;
      state.singleMonthlySubEventState.data = action.payload;
      state.singleMonthlySubEventState.error = null;
    },
    fetchSingleMonthlySubEventListFailure(state, action) {
      state.singleMonthlySubEventState.loading = false;
      state.singleMonthlySubEventState.error = action.payload;
    },
    fetchMonthlySubEventExportLoading(state, action) {
      state.monthlySubEventList.loading = action.payload;
    }
  }
});

export const {
  setMonthySubEventListData,
  updateMonthlySubEventListData,
  addEditMonthlySubEventListStart,
  addEditMonthlySubEventListSuccess,
  addEditMonthlySubEventListFailure,
  fetchMonthlySubEventListStart,
  fetchMonthlySubEventListSuccess,
  fetchMonthlySubEventListFailure,
  fetchSingleMonthlySubEventListStart,
  fetchSingleMonthlySubEventListSuccess,
  fetchSingleMonthlySubEventListFailure,
  fetchMonthlySubEventExportLoading
} = MonthlySubEventSlice.actions;
export default MonthlySubEventSlice.reducer;
