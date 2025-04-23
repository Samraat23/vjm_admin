import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type ISubEventFaq = BaseModel & {
  name?: string;
  sequence?: number;
  eventId?: string;
  subEventId?: string;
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
  subEventFaqList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<ISubEventFaq[]>,
  singleSubEventFaqState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISubEventFaq | null>
};

export const addEditSubEventFaqList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        //store name
        subEventFaq: {
          singleSubEventFaqState: { data }
        }
      } = getState();

      dispatch(addEditSubEventFaqListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        subEventId: data.subEventId,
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
        response = await fetchApi('/faq-sub-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/faq-sub-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditSubEventFaqListSuccess());
        dispatch(fetchSubEventFaqList({ subEventId: data.subEventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditSubEventFaqListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSubEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSubEventFaqList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    subEventId?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'faq-events/fetchSubEventFaqList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subEventId } =
        input || {};

      dispatch(fetchSubEventFaqListStart());

      const response = await fetchApi(
        `/faq-sub-events/all/${subEventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchSubEventFaqListSuccess({
              data: response.faqEventList,
              totalCount: response.totalFAQs
            })
          );
        } else {
          dispatch(fetchSubEventFaqExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchSubEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleSubFaqList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'faq-events/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleSubEventFaqListStart());
      const response = await fetchApi(`/faq-sub-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleSubEventFaqListSuccess(response.faqEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleSubEventFaqListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleSubEventFaqListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const SubEventFaqSlice = createSlice({
  name: 'eventSubFaq',
  initialState,
  reducers: {
    setSubEventFaqListData(state, action) {
      state.singleSubEventFaqState.data = action.payload;
    },
    updateSubEventFaqListData(state, action) {
      const oldData = state.singleSubEventFaqState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleSubEventFaqState.data = newData;
      } else {
        state.singleSubEventFaqState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSubEventFaqListStart(state) {
      state.singleSubEventFaqState.loading = true;
      state.singleSubEventFaqState.error = null;
    },
    addEditSubEventFaqListSuccess(state) {
      state.singleSubEventFaqState.loading = false;
      state.singleSubEventFaqState.error = null;
    },
    addEditSubEventFaqListFailure(state, action) {
      state.singleSubEventFaqState.loading = false;
      state.singleSubEventFaqState.error = action.payload;
    },

    //list event

    fetchSubEventFaqListStart(state) {
      state.subEventFaqList.loading = true;
      state.subEventFaqList.error = null;
    },
    fetchSubEventFaqListSuccess(state, action) {
      state.subEventFaqList.loading = false;
      const { data, totalCount } = action.payload;
      state.subEventFaqList.data = data;
      state.subEventFaqList.pagination.totalCount = totalCount;
      state.subEventFaqList.error = null;
    },
    fetchSubEventFaqListFailure(state, action) {
      state.subEventFaqList.loading = false;
      state.subEventFaqList.error = action.payload;
    },
    fetchSingleSubEventFaqListStart(state) {
      state.singleSubEventFaqState.loading = true;
      state.singleSubEventFaqState.error = null;
    },
    fetchSingleSubEventFaqListSuccess(state, action) {
      state.singleSubEventFaqState.loading = false;
      state.singleSubEventFaqState.data = action.payload;
      state.singleSubEventFaqState.error = null;
    },
    fetchSingleSubEventFaqListFailure(state, action) {
      state.singleSubEventFaqState.loading = false;
      state.singleSubEventFaqState.error = action.payload;
    },
    fetchSubEventFaqExportLoading(state, action) {
      state.subEventFaqList.loading = action.payload;
    }
  }
});

export const {
  addEditSubEventFaqListStart,
  addEditSubEventFaqListSuccess,
  addEditSubEventFaqListFailure,
  setSubEventFaqListData,
  updateSubEventFaqListData,

  fetchSubEventFaqListStart,
  fetchSubEventFaqListSuccess,
  fetchSubEventFaqListFailure,
  fetchSubEventFaqExportLoading,
  fetchSingleSubEventFaqListStart,
  fetchSingleSubEventFaqListSuccess,
  fetchSingleSubEventFaqListFailure
} = SubEventFaqSlice.actions;
export default SubEventFaqSlice.reducer;
