import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IBenefitsSlider = BaseModel & {
  name?: string;
  sequence?: number;
  logoImage?: string;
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
  benefitsSliderList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IBenefitsSlider[]>,
  singleBenefitsSliderState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IBenefitsSlider | null>
};

export const addEditBenefitsSliderList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'benefits-slider/addEdit',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationBenefitSlider: {
          singleBenefitsSliderState: { data }
        }
      } = getState();

      dispatch(addEditBenefitsSliderStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        logoImage: data.logoImage,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/benefits-slider-meditation/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/benefits-slider-meditation/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditBenefitsSliderSuccess());
        dispatch(fetchBenefitsSliderList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditBenefitsSliderFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditBenefitsSliderFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchBenefitsSliderList = createAsyncThunk<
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
>('benefits-slider/fetchList', async (input, { dispatch, rejectWithValue }) => {
  try {
    const { page, pageSize, keyword, field, active, exportData, eventId } =
      input || {};

    dispatch(fetchBenefitsSliderListStart());

    const response = await fetchApi(
      `/benefits-slider-meditation/all/${eventId}?page=${page || 1}&limit=${
        pageSize || 5
      }&field=${field || ''}&text=${keyword || ''}&active=${
        active || ''
      }&exportData=${exportData || false}`,
      { method: 'GET' }
    );

    console.log('response data ', response);
    if (response?.success) {
      if (!input?.exportData) {
        dispatch(
          fetchBenefitsSliderListSuccess({
            data: response.benefitsSliderEventList,
            totalCount: response.totalBenefitsSliderEvents
          })
        );
      } else {
        dispatch(fetchBenefitsSliderExportLoading(false));
      }
      return response;
    } else {
      throw new Error('No status or invalid response');
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(fetchBenefitsSliderListFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const fetchSingleBenefitsSlider = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'benefits-slider/fetchSingle',
  async (entityId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchSingleBenefitsSliderStart());
      const response = await fetchApi(
        `/benefits-slider-meditation/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleBenefitsSliderSuccess(response.benefitsSliderEventData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleBenefitsSliderFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleBenefitsSliderFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const benefitsSliderSlice = createSlice({
  name: 'benefitsSliders',
  initialState,
  reducers: {
    setBenefitsSliderData(state, action) {
      state.singleBenefitsSliderState.data = action.payload;
    },
    updateBenefitsSliderData(state, action) {
      const oldData = state.singleBenefitsSliderState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleBenefitsSliderState.data = newData;
      } else {
        state.singleBenefitsSliderState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditBenefitsSliderStart(state) {
      state.singleBenefitsSliderState.loading = true;
      state.singleBenefitsSliderState.error = null;
    },
    addEditBenefitsSliderSuccess(state) {
      state.singleBenefitsSliderState.loading = false;
      state.singleBenefitsSliderState.error = null;
    },
    addEditBenefitsSliderFailure(state, action) {
      state.singleBenefitsSliderState.loading = false;
      state.singleBenefitsSliderState.error = action.payload;
    },

    // List actions
    fetchBenefitsSliderListStart(state) {
      state.benefitsSliderList.loading = true;
      state.benefitsSliderList.error = null;
    },
    fetchBenefitsSliderListSuccess(state, action) {
      state.benefitsSliderList.loading = false;
      const { data, totalCount } = action.payload;
      state.benefitsSliderList.data = data;
      state.benefitsSliderList.pagination.totalCount = totalCount;
      state.benefitsSliderList.error = null;
    },
    fetchBenefitsSliderListFailure(state, action) {
      state.benefitsSliderList.loading = false;
      state.benefitsSliderList.error = action.payload;
    },
    fetchBenefitsSliderExportLoading(state, action) {
      state.benefitsSliderList.loading = action.payload;
    },

    // Single item actions
    fetchSingleBenefitsSliderStart(state) {
      state.singleBenefitsSliderState.loading = true;
      state.singleBenefitsSliderState.error = null;
    },
    fetchSingleBenefitsSliderSuccess(state, action) {
      state.singleBenefitsSliderState.loading = false;
      state.singleBenefitsSliderState.data = action.payload;
      state.singleBenefitsSliderState.error = null;
    },
    fetchSingleBenefitsSliderFailure(state, action) {
      state.singleBenefitsSliderState.loading = false;
      state.singleBenefitsSliderState.error = action.payload;
    }
  }
});

export const {
  setBenefitsSliderData,
  updateBenefitsSliderData,
  addEditBenefitsSliderStart,
  addEditBenefitsSliderSuccess,
  addEditBenefitsSliderFailure,
  fetchBenefitsSliderListStart,
  fetchBenefitsSliderListSuccess,
  fetchBenefitsSliderListFailure,
  fetchBenefitsSliderExportLoading,
  fetchSingleBenefitsSliderStart,
  fetchSingleBenefitsSliderSuccess,
  fetchSingleBenefitsSliderFailure
} = benefitsSliderSlice.actions;

export default benefitsSliderSlice.reducer;
