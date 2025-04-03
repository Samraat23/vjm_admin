import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type ISocialImpact = BaseModel & {
  name?: string;
  sequence?: number;
  eventId?: string;
  thumbanil_Image?: string;
  social_impact?: {
    content: {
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
        sequence: data.sequence,
        active: data.active,

        social_impact: data.social_impact
          ? JSON.stringify(data.social_impact)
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
        dispatch(addEditEventSocialImpactListSuccess());
        dispatch(fetchEventSocialImpactList());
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
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'monthly-event/fetchEventSocialImpactList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchEventSocialImpactListStart());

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
            fetchEventSocialImpactListSuccess({
              data: response.eventSocialImpactList,
              totalCount: response.totalEventsFaq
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
  'monthly-event/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventSocialImpactListStart());
      const response = await fetchApi(`/monthly-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventSocialImpactListSuccess(response.SliderEventData)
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
