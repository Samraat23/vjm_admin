import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';

export type IEventSlider = BaseModel & {
  name?: string;
  sequence?: number;
  sliderImage?: string;
  appImage?: string;
  webAppImage?: string;
  active?: string;
  eventId?: string;
  title?: {
    en?: string;
    hi?: string;
  };
};

const initialState = {
  sliderEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventSlider[]>,
  singleSliderEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventSlider | null>
};

export const addEditEventSliderList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        sliderEvents: {
          singleSliderEventState: { data }
        }
      } = getState();

      dispatch(addEditSliderEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        sliderImage: data.sliderImage,
        appImage: data.appImage,
        webAppImage: data.webAppImage,
        title: data.title ? JSON.stringify(data.title) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/slider-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/slider-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditSliderEventListSuccess());
        dispatch(fetchSliderEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditSliderEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSilderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSliderEventList = createAsyncThunk<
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
  'monthly-event/fetchSliderEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchSliderEventListStart());

      const response = await fetchApi(
        `/slider-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchSliderEventListSuccess({
              data: response.sliderEventList,
              totalCount: response.totalSliderEvents
            })
          );
        } else {
          dispatch(fetchSliderEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchSliderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleSliderEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchSingleSliderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleSliderEventListStart());
      const response = await fetchApi(`/slider-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleSliderEventListSuccess(response.sliderEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleSliderEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleSliderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const deleteMonthlyEventSlider = createAsyncThunk<
  any,
  string,
  { state: RootState }
>('sliderEvent/deleteMonthlyEventSlider', async (id, { dispatch }) => {
  dispatch(deleteMonthlyEventSliderStart());

  console.log('deleteMonthlyEventSlider', id);
  try {
    const response = await fetchApi(`/slider-events/delete/${id}`, {
      method: 'DELETE'
    });
    if (response.success) {
      dispatch(deleteMonthlyEventSliderSuccess(id));

      toast.success(' Event Slider deleted successfuly');
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      toast.error(errorMsg);
      dispatch(deleteMonthlyEventSliderFailure(errorMsg));
    }
  } catch (error: any) {
    dispatch(
      deleteMonthlyEventSliderFailure(
        error.message || 'Failed to delete Slider'
      )
    );
    toast.error(error.message);
  }
});

const sliderEventSlice = createSlice({
  name: 'sliderEvents',
  initialState,
  reducers: {
    setSliderEventListData(state, action) {
      state.singleSliderEventState.data = action.payload;
    },
    updateSilderEventListData(state, action) {
      const oldData = state.singleSliderEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleSliderEventState.data = newData;
      } else {
        state.singleSliderEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSliderEventListStart(state) {
      state.singleSliderEventState.loading = true;
      state.singleSliderEventState.error = null;
    },
    addEditSliderEventListSuccess(state) {
      state.singleSliderEventState.loading = false;
      state.singleSliderEventState.error = null;
    },
    addEditSilderEventListFailure(state, action) {
      state.singleSliderEventState.loading = false;
      state.singleSliderEventState.error = action.payload;
    },

    //list event

    fetchSliderEventListStart(state) {
      state.sliderEventList.loading = true;
      state.sliderEventList.error = null;
    },
    fetchSliderEventListSuccess(state, action) {
      state.sliderEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.sliderEventList.data = data;
      state.sliderEventList.pagination.totalCount = totalCount;
      state.sliderEventList.error = null;
    },
    fetchSliderEventListFailure(state, action) {
      state.sliderEventList.loading = false;
      state.sliderEventList.error = action.payload;
    },
    fetchSingleSliderEventListStart(state) {
      state.singleSliderEventState.loading = true;
      state.singleSliderEventState.error = null;
    },
    fetchSingleSliderEventListSuccess(state, action) {
      state.singleSliderEventState.loading = false;
      state.singleSliderEventState.data = action.payload;
      state.singleSliderEventState.error = null;
    },
    fetchSingleSliderEventListFailure(state, action) {
      state.singleSliderEventState.loading = false;
      state.singleSliderEventState.error = action.payload;
    },
    fetchSliderEventExportLoading(state, action) {
      state.sliderEventList.loading = action.payload;
    },
    deleteMonthlyEventSliderStart(state) {
      state.singleSliderEventState.loading = true;
      state.singleSliderEventState.error = null;
    },
    deleteMonthlyEventSliderSuccess(state, action) {
      state.singleSliderEventState.loading = false;
    },
    deleteMonthlyEventSliderFailure(state, action) {
      state.singleSliderEventState.loading = false;
      state.singleSliderEventState.error = action.payload;
    }
  }
});

export const {
  setSliderEventListData,
  updateSilderEventListData,
  addEditSliderEventListStart,
  addEditSliderEventListSuccess,
  addEditSilderEventListFailure,
  fetchSliderEventListStart,
  fetchSliderEventListSuccess,
  fetchSliderEventListFailure,
  fetchSliderEventExportLoading,
  fetchSingleSliderEventListStart,
  fetchSingleSliderEventListSuccess,
  fetchSingleSliderEventListFailure,
  deleteMonthlyEventSliderStart,
  deleteMonthlyEventSliderSuccess,
  deleteMonthlyEventSliderFailure
} = sliderEventSlice.actions;
export default sliderEventSlice.reducer;
