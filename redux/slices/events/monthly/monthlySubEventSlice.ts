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
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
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
  };
};

const initialState = {
  monthlyEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMonthlySubEvent[]>,
  singleMonthlyEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMonthlySubEvent | null>
};

export const addEditMonthlyEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        monthlyEvents: {
          singleMonthlyEventState: { data }
        }
      } = getState();

      dispatch(addEditMonthlyEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        slug: data.slug,
        name: data.name,
        sequence: data.sequence,
        shortDescription: data.shortDescription,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        startDateTime: data.startDateTime,
        endDateTime: data.endDateTime,
        metaKeywords: data.metaKeywords,
        active: data.active,
        eventLocation: data.eventLocation
          ? JSON.stringify(data.eventLocation)
          : undefined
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
        dispatch(addEditMonthlyEventListSuccess());
        dispatch(fetchMonthlyEventList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditMonthlyEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMonthlyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMonthlyEventList = createAsyncThunk<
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
  'monthly-event/fetchMonthlyEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchMonthlyEventListStart());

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
            fetchMonthlyEventListSuccess({
              data: response.monthlyEventList,
              totalCount: response.totalMonthlyEvents
            })
          );
        } else {
          dispatch(fetchMonthlyEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchMonthlyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleMonthlyEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchSingleMonthlyEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleMonthlyEventListStart());
      const response = await fetchApi(`/monthly-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleMonthlyEventListSuccess(response.monthlyEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleMonthlyEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleMonthlyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const monthlyEventSlice = createSlice({
  name: 'monthlyEvents',
  initialState,
  reducers: {
    setMonthyEventListData(state, action) {
      state.singleMonthlyEventState.data = action.payload;
    },
    updateMonthlyEventListData(state, action) {
      const oldData = state.singleMonthlyEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleMonthlyEventState.data = newData;
      } else {
        state.singleMonthlyEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMonthlyEventListStart(state) {
      state.singleMonthlyEventState.loading = true;
      state.singleMonthlyEventState.error = null;
    },
    addEditMonthlyEventListSuccess(state) {
      state.singleMonthlyEventState.loading = false;
      state.singleMonthlyEventState.error = null;
    },
    addEditMonthlyEventListFailure(state, action) {
      state.singleMonthlyEventState.loading = false;
      state.singleMonthlyEventState.error = action.payload;
    },
    fetchMonthlyEventListStart(state) {
      state.monthlyEventList.loading = true;
      state.monthlyEventList.error = null;
    },
    fetchMonthlyEventListSuccess(state, action) {
      state.monthlyEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.monthlyEventList.data = data;
      state.monthlyEventList.pagination.totalCount = totalCount;
      state.monthlyEventList.error = null;
    },
    fetchMonthlyEventListFailure(state, action) {
      state.monthlyEventList.loading = false;
      state.monthlyEventList.error = action.payload;
    },
    fetchSingleMonthlyEventListStart(state) {
      state.singleMonthlyEventState.loading = true;
      state.singleMonthlyEventState.error = null;
    },
    fetchSingleMonthlyEventListSuccess(state, action) {
      state.singleMonthlyEventState.loading = false;
      state.singleMonthlyEventState.data = action.payload;
      state.singleMonthlyEventState.error = null;
    },
    fetchSingleMonthlyEventListFailure(state, action) {
      state.singleMonthlyEventState.loading = false;
      state.singleMonthlyEventState.error = action.payload;
    },
    fetchMonthlyEventExportLoading(state, action) {
      state.monthlyEventList.loading = action.payload;
    }
  }
});

export const {
  setMonthyEventListData,
  updateMonthlyEventListData,
  addEditMonthlyEventListStart,
  addEditMonthlyEventListSuccess,
  addEditMonthlyEventListFailure,
  fetchMonthlyEventListStart,
  fetchMonthlyEventListSuccess,
  fetchMonthlyEventListFailure,
  fetchSingleMonthlyEventListStart,
  fetchSingleMonthlyEventListSuccess,
  fetchSingleMonthlyEventListFailure,
  fetchMonthlyEventExportLoading
} = monthlyEventSlice.actions;
export default monthlyEventSlice.reducer;
