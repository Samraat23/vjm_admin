import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { toast } from 'sonner';

export type IEventSubSlider = BaseModel & {
  name?: string;
  sequence?: number;
  sliderImage?: File[] | string;
  appImage?: string;
  webMobImage?: string;
  active?: string;
  subEventId?: string;
  eventId?: string;
};

const initialState = {
  sliderSubEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventSubSlider[]>,
  singleSliderSubEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventSubSlider | null>
};

export const addEditEventSubSliderList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'slider-sub-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        sliderSubEvents: {
          singleSliderSubEventState: { data }
        }
      } = getState();

      dispatch(addEditSliderSubEventListStart());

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
        sliderImage: data.sliderImage,
        appImage: data.appImage,
        webMobImage: data.webMobImage
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/sub-event-slider/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/sub-event-slider/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditSliderSubEventListSuccess());
        dispatch(fetchSliderSubEventList({ subEventId: data.subEventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditSliderSubEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSilderSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSliderSubEventList = createAsyncThunk<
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
  'monthly-sub-event/fetchSliderSubEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subEventId } =
        input || {};

      dispatch(fetchSliderSubEventListStart());

      const response = await fetchApi(
        `/sub-event-slider/all/${subEventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchSliderSubEventListSuccess({
              data: response.sliderSubEventList,
              totalCount: response.totalSliderSubEvents
            })
          );
        } else {
          dispatch(fetchSliderSubEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchSliderSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleSliderSubEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-Sub-event/fetchSingleSliderSubEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleSliderSubEventListStart());
      const response = await fetchApi(`/sub-event-slider/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleSliderSubEventListSuccess(response.sliderSubEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleSliderSubEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleSliderSubEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const deleteMonthlySubEventSlider = createAsyncThunk<
  any,
  string,
  { state: RootState }
>('sliderSubEvent/deleteMonthlySubEventSlider', async (id, { dispatch }) => {
  dispatch(deleteMonthlySubEventSliderStart());

  console.log('deleteMonthlySubEventSlider', id);
  try {
    const response = await fetchApi(`/sub-event-slider/delete/${id}`, {
      method: 'DELETE'
    });
    if (response.success) {
      dispatch(deleteMonthlySubEventSliderSuccess(id));

      toast.success('Sub Event Slider deleted successfuly');
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      toast.error(errorMsg);
      dispatch(deleteMonthlySubEventSliderFailure(errorMsg));
    }
  } catch (error: any) {
    dispatch(
      deleteMonthlySubEventSliderFailure(
        error.message || 'Failed to delete Slider'
      )
    );
    toast.error(error.message);
  }
});

const sliderSubEventSlice = createSlice({
  name: 'sliderSubEvents',
  initialState,
  reducers: {
    setSliderSubEventListData(state, action) {
      state.singleSliderSubEventState.data = action.payload;
    },
    updateSilderSubEventListData(state, action) {
      const oldData = state.singleSliderSubEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleSliderSubEventState.data = newData;
      } else {
        state.singleSliderSubEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSliderSubEventListStart(state) {
      state.singleSliderSubEventState.loading = true;
      state.singleSliderSubEventState.error = null;
    },
    addEditSliderSubEventListSuccess(state) {
      state.singleSliderSubEventState.loading = false;
      state.singleSliderSubEventState.error = null;
    },
    addEditSilderSubEventListFailure(state, action) {
      state.singleSliderSubEventState.loading = false;
      state.singleSliderSubEventState.error = action.payload;
    },

    //list event

    fetchSliderSubEventListStart(state) {
      state.sliderSubEventList.loading = true;
      state.sliderSubEventList.error = null;
    },
    fetchSliderSubEventListSuccess(state, action) {
      state.sliderSubEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.sliderSubEventList.data = data;
      state.sliderSubEventList.pagination.totalCount = totalCount;
      state.sliderSubEventList.error = null;
    },
    fetchSliderSubEventListFailure(state, action) {
      state.sliderSubEventList.loading = false;
      state.sliderSubEventList.error = action.payload;
    },
    fetchSingleSliderSubEventListStart(state) {
      state.singleSliderSubEventState.loading = true;
      state.singleSliderSubEventState.error = null;
    },
    fetchSingleSliderSubEventListSuccess(state, action) {
      state.singleSliderSubEventState.loading = false;
      state.singleSliderSubEventState.data = action.payload;
      state.singleSliderSubEventState.error = null;
    },
    fetchSingleSliderSubEventListFailure(state, action) {
      state.singleSliderSubEventState.loading = false;
      state.singleSliderSubEventState.error = action.payload;
    },
    fetchSliderSubEventExportLoading(state, action) {
      state.sliderSubEventList.loading = action.payload;
    },
    deleteMonthlySubEventSliderStart(state) {
      state.singleSliderSubEventState.loading = true;
      state.singleSliderSubEventState.error = null;
    },
    deleteMonthlySubEventSliderSuccess(state, action) {
      state.singleSliderSubEventState.loading = false;
    },
    deleteMonthlySubEventSliderFailure(state, action) {
      state.singleSliderSubEventState.loading = false;
      state.singleSliderSubEventState.error = action.payload;
    }
  }
});

export const {
  setSliderSubEventListData,
  updateSilderSubEventListData,
  addEditSliderSubEventListStart,
  addEditSliderSubEventListSuccess,
  addEditSilderSubEventListFailure,
  fetchSliderSubEventListStart,
  fetchSliderSubEventListSuccess,
  fetchSliderSubEventListFailure,
  fetchSliderSubEventExportLoading,
  fetchSingleSliderSubEventListStart,
  fetchSingleSliderSubEventListSuccess,
  fetchSingleSliderSubEventListFailure,
  deleteMonthlySubEventSliderStart,
  deleteMonthlySubEventSliderSuccess,
  deleteMonthlySubEventSliderFailure
} = sliderSubEventSlice.actions;
export default sliderSubEventSlice.reducer;
