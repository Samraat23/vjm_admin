import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import {
  processNestedAWSFields,
  uploadAWSFile
} from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IAnnuallyOverview = BaseModel & {
  eventId?: string;
  designState?: {
    design1: boolean;
    design2: boolean;
    design3: boolean;
  };
  design1?: {
    headerSection?: {
      active?: boolean;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    backgroundSection?: {
      type: 'image' | 'color';
      value: File | string;
      scrollCSSId: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
    overviewListSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    }[];
  };
  design2?: {
    headerSection?: {
      active?: boolean;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    backgroundSection?: {
      type: 'image' | 'color';
      value: File | string;
      scrollCSSId: string;
      overlayColorActive?: boolean;
      overlayColor?: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
    };
    overviewSection?: {
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      title: {
        en?: string;
        hi?: string;
      };
      description: {
        en?: string;
        hi?: string;
      };
      buttonLabel: {
        en?: string;
        hi?: string;
      };
    };
    extraDetailListSection?: {
      active?: boolean;
      title?: { en?: string; hi?: string };
      description?: {
        en?: string;
        hi?: string;
      };
      extraDetails: {
        logoImage?: File | string;
        title: { en?: string; hi?: string };
        description: { en?: string; hi?: string };
      }[];
    };
  };
  design3?: {
    headerSection?: {
      active?: boolean;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    backgroundSection?: {
      type: 'image' | 'color';
      value: File | string;
      scrollCSSId: string;
    };
    overviewSection?: {
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      title: {
        en?: string;
        hi?: string;
      };
      description: {
        en?: string;
        hi?: string;
      };
      buttonLabel: {
        en?: string;
        hi?: string;
      };
    };
    extraDetailListSection?: {
      active?: boolean;
      extraDetails: {
        logoImage?: File | string;
        title: { en?: string; hi?: string };
        description: { en?: string; hi?: string };
      }[];
    };
  };
};

const initialState = {
  annuallyOverviewState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IAnnuallyOverview | null>
};

export const addEditAnnualOverviewConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annual-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        annualyOverview: {
          annuallyOverviewState: { data }
        }
      } = getState();

      dispatch(addEditAnnualOverviewConfigStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      // Process AWS Fields for Image Uploads
      if (clonedData.design1) {
        clonedData.design1 = await processNestedAWSFields(clonedData.design1);
      }
      if (clonedData.design2) {
        clonedData.design2 = await processNestedAWSFields(clonedData.design2);
      }
      if (clonedData.design2) {
        clonedData.design2 = await processNestedAWSFields(clonedData.design2);
      }
      if (clonedData.design3) {
        clonedData.design3 = await processNestedAWSFields(clonedData.design3);
      }

      const formData = new FormData();
      const reqData: any = {
        designState: clonedData.designState
          ? JSON.stringify(clonedData.designState)
          : JSON.stringify({ design1: true, design2: false, design3: false }),
        design1: clonedData.design1
          ? JSON.stringify(clonedData.design1)
          : JSON.stringify({}),
        design2: clonedData.design2
          ? JSON.stringify(clonedData.design2)
          : JSON.stringify({}),
        design3: clonedData.design3
          ? JSON.stringify(clonedData.design3)
          : JSON.stringify({})
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        `/overview-annual/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditAnnualOverviewConfigSuccess());
        // dispatch(setAnnualOverviewData(null));
        // dispatch(fetchAnnualOverview(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditAnnualOverviewConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditAnnualOverviewConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchAnnualOverview = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annual-event/fetchAnnualOverview',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchAnnualOverviewStart());

      const response = await fetchApi(`/overview-annual/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchAnnualOverviewSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchAnnualOverviewFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchAnnualOverviewFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const annuallyOverviewSlice = createSlice({
  name: 'annualOverview',
  initialState,
  reducers: {
    fetchAnnualOverviewStart(state) {
      (state.annuallyOverviewState.loading = true),
        (state.annuallyOverviewState.loading = null);
    },
    fetchAnnualOverviewSuccess(state, action) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.data = action.payload;
      state.annuallyOverviewState.error = null;
    },
    fetchAnnualOverviewFailure(state, action) {
      (state.annuallyOverviewState.loading = false),
        (state.annuallyOverviewState.data = action.payload);
      state.annuallyOverviewState.error = null;
    },
    setAnnualOverviewData(state, action) {
      state.annuallyOverviewState.data = action.payload;
    },
    updateAnnualOverviewData(state, action) {
      const oldData = state.annuallyOverviewState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.annuallyOverviewState.data = newData;
      } else {
        state.annuallyOverviewState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditAnnualOverviewConfigStart(state) {
      state.annuallyOverviewState.loading = true;
      state.annuallyOverviewState.addEditLoading = true;
      state.annuallyOverviewState.error = null;
    },
    addEditAnnualOverviewConfigSuccess(state) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.addEditLoading = false;
      state.annuallyOverviewState.error = null;
    },
    addEditAnnualOverviewConfigFailure(state, action) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.error = action.payload;
    }
  }
});

export const {
  addEditAnnualOverviewConfigFailure,
  addEditAnnualOverviewConfigStart,
  addEditAnnualOverviewConfigSuccess,
  fetchAnnualOverviewFailure,
  fetchAnnualOverviewStart,
  fetchAnnualOverviewSuccess,
  setAnnualOverviewData,
  updateAnnualOverviewData
} = annuallyOverviewSlice.actions;

export default annuallyOverviewSlice.reducer;
