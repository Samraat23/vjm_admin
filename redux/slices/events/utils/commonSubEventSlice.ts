import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { Content } from 'next/font/google';

export type ICommonSubEvent = BaseModel & {
  name?: string;
  sequence?: number;
  link?: string;
  thumbnailImage?: string;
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
  commonSubEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<ICommonSubEvent[]>,
  singleCommonSubEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ICommonSubEvent | null>
};

export const addEditCommonSubEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        commonSubEvent: {
          singleCommonSubEventState: { data }
        }
      } = getState();

      dispatch(addEditCommonSubEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        link: data.link,
        active: data.active,
        thumbnailImage: data.thumbnailImage,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/common-sub-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/common-sub-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditCommonSubEventListSuccess());
        dispatch(fetchCommonSubEventList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditCommonSubEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditCommonSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCommonSubEventList = createAsyncThunk<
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
  'monthly-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchCommonSubEventListStart());

      const response = await fetchApi(
        `/common-sub-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchCommonSubEventListSuccess({
              data: response.commonSubEventList,
              totalCount: response.totalCommonSubEvents
            })
          );
        } else {
          dispatch(fetchCommonSubEventExportLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchCommonSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleCommonSubEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleCommonSubEventListStart());
      const response = await fetchApi(`/common-sub-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleCommonSubEventListSuccess(response.commonSubEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleCommonSubEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleCommonSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const commonSubEventSlice = createSlice({
  name: 'commonSubEvent',
  initialState,
  reducers: {
    setCommonSubEventListData(state, action) {
      state.singleCommonSubEventState.data = action.payload;
    },
    updateCommonSubEventListData(state, action) {
      const oldData = state.singleCommonSubEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleCommonSubEventState.data = newData;
      } else {
        state.singleCommonSubEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditCommonSubEventListStart(state) {
      state.singleCommonSubEventState.loading = true;
      state.singleCommonSubEventState.error = null;
    },
    addEditCommonSubEventListSuccess(state) {
      state.singleCommonSubEventState.loading = false;
      state.singleCommonSubEventState.error = null;
    },
    addEditCommonSubEventListFailure(state, action) {
      state.singleCommonSubEventState.loading = false;
      state.singleCommonSubEventState.error = action.payload;
    },

    //list event

    fetchCommonSubEventListStart(state) {
      state.commonSubEventList.loading = true;
      state.commonSubEventList.error = null;
    },
    fetchCommonSubEventListSuccess(state, action) {
      state.commonSubEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.commonSubEventList.data = data;
      state.commonSubEventList.pagination.totalCount = totalCount;
      state.commonSubEventList.error = null;
    },
    fetchCommonSubEventListFailure(state, action) {
      state.commonSubEventList.loading = false;
      state.commonSubEventList.error = action.payload;
    },
    fetchSingleCommonSubEventListStart(state) {
      state.singleCommonSubEventState.loading = true;
      state.singleCommonSubEventState.error = null;
    },
    fetchSingleCommonSubEventListSuccess(state, action) {
      state.singleCommonSubEventState.loading = false;
      state.singleCommonSubEventState.data = action.payload;
      state.singleCommonSubEventState.error = null;
    },
    fetchSingleCommonSubEventListFailure(state, action) {
      state.singleCommonSubEventState.loading = false;
      state.singleCommonSubEventState.error = action.payload;
    },
    fetchCommonSubEventExportLoading(state, action) {
      state.commonSubEventList.loading = action.payload;
    }
  }
});

export const {
  addEditCommonSubEventListStart,
  addEditCommonSubEventListSuccess,
  addEditCommonSubEventListFailure,
  setCommonSubEventListData,
  updateCommonSubEventListData,

  fetchCommonSubEventListStart,
  fetchCommonSubEventListSuccess,
  fetchCommonSubEventExportLoading,
  fetchCommonSubEventListFailure,
  fetchSingleCommonSubEventListFailure,
  fetchSingleCommonSubEventListSuccess,
  fetchSingleCommonSubEventListStart
} = commonSubEventSlice.actions;
export default commonSubEventSlice.reducer;
