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

export type ICustomOverview = BaseModel & {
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
  customOverviewState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ICustomOverview | null>
};

export const addEditCustomOverviewConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        customOverview: {
          customOverviewState: { data }
        }
      } = getState();

      dispatch(addEditCustomOverviewConfigStart());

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
        `/events/overview/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditCustomOverviewConfigSuccess());
        // dispatch(setCustomOverviewData(null));
        // dispatch(fetchCustomOverview(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditCustomOverviewConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditCustomOverviewConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCustomOverview = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event/fetchCustomOverview',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchCustomOverviewStart());

      const response = await fetchApi(`/events/overview/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchCustomOverviewSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchCustomOverviewFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchCustomOverviewFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const customOverviewSlice = createSlice({
  name: 'customOverview',
  initialState,
  reducers: {
    fetchCustomOverviewStart(state) {
      (state.customOverviewState.loading = true),
        (state.customOverviewState.loading = null);
    },
    fetchCustomOverviewSuccess(state, action) {
      state.customOverviewState.loading = false;
      state.customOverviewState.data = action.payload;
      state.customOverviewState.error = null;
    },
    fetchCustomOverviewFailure(state, action) {
      (state.customOverviewState.loading = false),
        (state.customOverviewState.data = action.payload);
      state.customOverviewState.error = null;
    },
    setCustomOverviewData(state, action) {
      state.customOverviewState.data = action.payload;
    },
    updateCustomOverviewData(state, action) {
      const oldData = state.customOverviewState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.customOverviewState.data = newData;
      } else {
        state.customOverviewState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditCustomOverviewConfigStart(state) {
      state.customOverviewState.loading = true;
      state.customOverviewState.addEditLoading = true;
      state.customOverviewState.error = null;
    },
    addEditCustomOverviewConfigSuccess(state) {
      state.customOverviewState.loading = false;
      state.customOverviewState.addEditLoading = false;
      state.customOverviewState.error = null;
    },
    addEditCustomOverviewConfigFailure(state, action) {
      state.customOverviewState.loading = false;
      state.customOverviewState.loading = false;
      state.customOverviewState.error = action.payload;
    }
  }
});

export const {
  addEditCustomOverviewConfigFailure,
  addEditCustomOverviewConfigStart,
  addEditCustomOverviewConfigSuccess,
  fetchCustomOverviewFailure,
  fetchCustomOverviewStart,
  fetchCustomOverviewSuccess,
  setCustomOverviewData,
  updateCustomOverviewData
} = customOverviewSlice.actions;

export default customOverviewSlice.reducer;
