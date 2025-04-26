import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type ISocialImpact = BaseModel & {
  name?: string;
  sequence?: number;
  eventId?: string;
  link?: string;
  thumbnailImage?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
  };
  active?: boolean;
};

const initialState = {
  eventSocialImpactList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<ISocialImpact[]>,
  singleEventSocialImpactState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISocialImpact | null>
};

export const addEditEventSocialImpactList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        //store name
        SocialImapct: {
          singleEventSocialImpactState: { data }
        }
      } = getState();

      dispatch(addEditEventSocialImpactListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        link: data.link,
        thumbnailImage: data.thumbnailImage,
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
        response = await fetchApi('/social-impact-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/social-impact-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventSocialImpactListSuccess());
        dispatch(fetchEventSocialImpactList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventSocialImpactListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditeventSocialImpactListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventSocialImpactList = createAsyncThunk<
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
  'social-impact-events/fetchEventSocialImpactList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchEventSocialImpactListStart());

      const response = await fetchApi(
        `/social-impact-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventSocialImpactListSuccess({
              data: response.socialImpactList,
              totalCount: response.totalSocialImpacts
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
      dispatch(fetchEventSocialImpactListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleSocialImpactList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'social-impact-events/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventSocialImpactListStart());
      const response = await fetchApi(`/social-impact-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventSocialImpactListSuccess(response.socialImpactData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventSocialImpactListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventSocialImpactListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const EventFaqSlice = createSlice({
  name: 'eventFaq',
  initialState,
  reducers: {
    seteventSocialImpactListData(state, action) {
      state.singleEventSocialImpactState.data = action.payload;
    },
    updateeventSocialImpactListData(state, action) {
      const oldData = state.singleEventSocialImpactState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventSocialImpactState.data = newData;
      } else {
        state.singleEventSocialImpactState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventSocialImpactListStart(state) {
      state.singleEventSocialImpactState.loading = true;
      state.singleEventSocialImpactState.error = null;
    },
    addEditEventSocialImpactListSuccess(state) {
      state.singleEventSocialImpactState.loading = false;
      state.singleEventSocialImpactState.error = null;
    },
    addEditeventSocialImpactListFailure(state, action) {
      state.singleEventSocialImpactState.loading = false;
      state.singleEventSocialImpactState.error = action.payload;
    },

    //list event

    fetchEventSocialImpactListStart(state) {
      state.eventSocialImpactList.loading = true;
      state.eventSocialImpactList.error = null;
    },
    fetchEventSocialImpactListSuccess(state, action) {
      state.eventSocialImpactList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventSocialImpactList.data = data;
      state.eventSocialImpactList.pagination.totalCount = totalCount;
      state.eventSocialImpactList.error = null;
    },
    fetchEventSocialImpactListFailure(state, action) {
      state.eventSocialImpactList.loading = false;
      state.eventSocialImpactList.error = action.payload;
    },
    fetchSingleEventSocialImpactListStart(state) {
      state.singleEventSocialImpactState.loading = true;
      state.singleEventSocialImpactState.error = null;
    },
    fetchSingleEventSocialImpactListSuccess(state, action) {
      state.singleEventSocialImpactState.loading = false;
      state.singleEventSocialImpactState.data = action.payload;
      state.singleEventSocialImpactState.error = null;
    },
    fetchSingleEventSocialImpactListFailure(state, action) {
      state.singleEventSocialImpactState.loading = false;
      state.singleEventSocialImpactState.error = action.payload;
    },
    fetchEventFaqExportLoading(state, action) {
      state.eventSocialImpactList.loading = action.payload;
    }
  }
});

export const {
  addEditEventSocialImpactListStart,
  addEditEventSocialImpactListSuccess,
  addEditeventSocialImpactListFailure,
  seteventSocialImpactListData,
  updateeventSocialImpactListData,

  fetchEventSocialImpactListStart,
  fetchEventSocialImpactListSuccess,
  fetchEventSocialImpactListFailure,
  fetchEventFaqExportLoading,
  fetchSingleEventSocialImpactListStart,
  fetchSingleEventSocialImpactListSuccess,
  fetchSingleEventSocialImpactListFailure
} = EventFaqSlice.actions;
export default EventFaqSlice.reducer;
