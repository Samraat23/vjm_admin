import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IGiftSlider = BaseModel & {
  name?: string;
  sequence?: number;
  sliderImage?: string;
  active?: boolean;
  eventId?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
    description?: {
      en?: string;
      hi?: string;
    };
  };
};

const initialState = {
  giftSliderList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IGiftSlider[]>,
  singleGiftSliderState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IGiftSlider | null>
};

export const addEditGiftSliderList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'gift-slider/addEdit',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationGiftSlidersEvents: {
          singleGiftSliderState: { data }
        }
      } = getState();

      dispatch(addEditGiftSliderStart());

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
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/gift-slider-meditation/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/gift-slider-meditation/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditGiftSliderSuccess());
        dispatch(fetchGiftSliderList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditGiftSliderFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditGiftSliderFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchGiftSliderList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: boolean;
    eventId?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>('gift-slider/fetchList', async (input, { dispatch, rejectWithValue }) => {
  try {
    const { page, pageSize, keyword, field, active, exportData, eventId } =
      input || {};

    dispatch(fetchGiftSliderListStart());

    const response = await fetchApi(
      `/gift-slider-meditation/all/${eventId}?page=${page || 1}&limit=${
        pageSize || 5
      }&field=${field || ''}&text=${keyword || ''}&active=${
        active || ''
      }&exportData=${exportData || false}`,
      { method: 'GET' }
    );

    console.log('resposnse data ', response);
    if (response?.success) {
      if (!input?.exportData) {
        dispatch(
          fetchGiftSliderListSuccess({
            data: response.giftSliderEventList,
            totalCount: response.totalGiftSliderEvents
          })
        );
      } else {
        dispatch(fetchGiftSliderExportLoading(false));
      }
      return response;
    } else {
      throw new Error('No status or invalid response');
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(fetchGiftSliderListFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const fetchSingleGiftSlider = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'gift-slider/fetchSingle',
  async (entityId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchSingleGiftSliderStart());
      const response = await fetchApi(
        `/gift-slider-meditation/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSingleGiftSliderSuccess(response.giftSliderEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleGiftSliderFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleGiftSliderFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const giftSliderSlice = createSlice({
  name: 'giftSliders',
  initialState,
  reducers: {
    setGiftSliderData(state, action) {
      state.singleGiftSliderState.data = action.payload;
    },
    updateGiftSliderData(state, action) {
      const oldData = state.singleGiftSliderState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleGiftSliderState.data = newData;
      } else {
        state.singleGiftSliderState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditGiftSliderStart(state) {
      state.singleGiftSliderState.loading = true;
      state.singleGiftSliderState.error = null;
    },
    addEditGiftSliderSuccess(state) {
      state.singleGiftSliderState.loading = false;
      state.singleGiftSliderState.error = null;
    },
    addEditGiftSliderFailure(state, action) {
      state.singleGiftSliderState.loading = false;
      state.singleGiftSliderState.error = action.payload;
    },

    // List actions
    fetchGiftSliderListStart(state) {
      state.giftSliderList.loading = true;
      state.giftSliderList.error = null;
    },
    fetchGiftSliderListSuccess(state, action) {
      state.giftSliderList.loading = false;
      const { data, totalCount } = action.payload;
      state.giftSliderList.data = data;
      state.giftSliderList.pagination.totalCount = totalCount;
      state.giftSliderList.error = null;
    },
    fetchGiftSliderListFailure(state, action) {
      state.giftSliderList.loading = false;
      state.giftSliderList.error = action.payload;
    },
    fetchGiftSliderExportLoading(state, action) {
      state.giftSliderList.loading = action.payload;
    },

    // Single item actions
    fetchSingleGiftSliderStart(state) {
      state.singleGiftSliderState.loading = true;
      state.singleGiftSliderState.error = null;
    },
    fetchSingleGiftSliderSuccess(state, action) {
      state.singleGiftSliderState.loading = false;
      state.singleGiftSliderState.data = action.payload;
      state.singleGiftSliderState.error = null;
    },
    fetchSingleGiftSliderFailure(state, action) {
      state.singleGiftSliderState.loading = false;
      state.singleGiftSliderState.error = action.payload;
    }
  }
});

export const {
  setGiftSliderData,
  updateGiftSliderData,
  addEditGiftSliderStart,
  addEditGiftSliderSuccess,
  addEditGiftSliderFailure,
  fetchGiftSliderListStart,
  fetchGiftSliderListSuccess,
  fetchGiftSliderListFailure,
  fetchGiftSliderExportLoading,
  fetchSingleGiftSliderStart,
  fetchSingleGiftSliderSuccess,
  fetchSingleGiftSliderFailure
} = giftSliderSlice.actions;

export default giftSliderSlice.reducer;
