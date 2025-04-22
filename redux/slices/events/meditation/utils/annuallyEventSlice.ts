import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { date } from 'zod';

export type IAnnuallyEvent = BaseModel & {
  name?: string;
  slug?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  shortDescription?: string;
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
  startDateTime?: string;
  endDateTime?: string;
  eventLocation?: {
    en?: string;
    hi?: string;
  };
};

const initialState = {
  annuallyEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IAnnuallyEvent[]>,
  singleAnnuallyEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IAnnuallyEvent | null>
};

export const addEditAnnuallyEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annually-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        annuallyEvents: {
          singleAnnuallyEventState: { data }
        }
      } = getState();

      dispatch(addEditAnnuallyEventListStart());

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
        response = await fetchApi('/annually-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/annually-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditAnnuallyEventListSuccess());
        dispatch(fetchAnnuallyEventList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditAnnuallyEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditAnnuallyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchAnnuallyEventList = createAsyncThunk<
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
  'annually-event/fetchAnnuallyEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchAnnuallyEventListStart());

      const response = await fetchApi(
        `/annually-events/all?page=${page || 1}&limit=${pageSize || 5}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchAnnuallyEventListSuccess({
              data: response.AnnuallyEventList,
              totalCount: response.totalAnnuallyEvents
            })
          );
        } else {
          dispatch(fetchAnnuallyEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchAnnuallyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleAnnuallyEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annually-event/fetchSingleAnnuallyEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleAnnuallyEventListStart());
      const response = await fetchApi(`/annually-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleAnnuallyEventListSuccess(response.AnnuallyEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleAnnuallyEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleAnnuallyEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const annuallyEventSlice = createSlice({
  name: 'annuallyEvents',
  initialState,
  reducers: {
    setAnnuallyEventListData(state, action) {
      state.singleAnnuallyEventState.data = action.payload;
    },
    updateAnnuallyEventListData(state, action) {
      const oldData = state.singleAnnuallyEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleAnnuallyEventState.data = newData;
      } else {
        state.singleAnnuallyEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditAnnuallyEventListStart(state) {
      state.singleAnnuallyEventState.loading = true;
      state.singleAnnuallyEventState.error = null;
    },
    addEditAnnuallyEventListSuccess(state) {
      state.singleAnnuallyEventState.loading = false;
      state.singleAnnuallyEventState.error = null;
    },
    addEditAnnuallyEventListFailure(state, action) {
      state.singleAnnuallyEventState.loading = false;
      state.singleAnnuallyEventState.error = action.payload;
    },
    fetchAnnuallyEventListStart(state) {
      state.annuallyEventList.loading = true;
      state.annuallyEventList.error = null;
    },
    fetchAnnuallyEventListSuccess(state, action) {
      state.annuallyEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.annuallyEventList.data = data;
      state.annuallyEventList.pagination.totalCount = totalCount;
      state.annuallyEventList.error = null;
    },
    fetchAnnuallyEventListFailure(state, action) {
      state.annuallyEventList.loading = false;
      state.annuallyEventList.error = action.payload;
    },
    fetchSingleAnnuallyEventListStart(state) {
      state.singleAnnuallyEventState.loading = true;
      state.singleAnnuallyEventState.error = null;
    },
    fetchSingleAnnuallyEventListSuccess(state, action) {
      state.singleAnnuallyEventState.loading = false;
      state.singleAnnuallyEventState.data = action.payload;
      state.singleAnnuallyEventState.error = null;
    },
    fetchSingleAnnuallyEventListFailure(state, action) {
      state.singleAnnuallyEventState.loading = false;
      state.singleAnnuallyEventState.error = action.payload;
    },
    fetchAnnuallyEventExportLoading(state, action) {
      state.annuallyEventList.loading = action.payload;
    }
  }
});

export const {
  setAnnuallyEventListData,
  updateAnnuallyEventListData,
  addEditAnnuallyEventListStart,
  addEditAnnuallyEventListSuccess,
  addEditAnnuallyEventListFailure,
  fetchAnnuallyEventListStart,
  fetchAnnuallyEventListSuccess,
  fetchAnnuallyEventListFailure,
  fetchSingleAnnuallyEventListStart,
  fetchSingleAnnuallyEventListSuccess,
  fetchSingleAnnuallyEventListFailure,
  fetchAnnuallyEventExportLoading
} = annuallyEventSlice.actions;
export default annuallyEventSlice.reducer;
