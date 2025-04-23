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

export type IMeditationOverview = BaseModel & {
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
  meditationOverviewState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IMeditationOverview | null>
};

export const addEditMeditationOverviewConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationOverview: {
          meditationOverviewState: { data }
        }
      } = getState();

      dispatch(addEditMeditationOverviewConfigStart());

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
        `/overview-meditation/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditMeditationOverviewConfigSuccess());
        // dispatch(setMeditationOverviewData(null));
        // dispatch(fetchMeditationOverview(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditMeditationOverviewConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMeditationOverviewConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMeditationOverview = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/fetchMeditationOverview',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchMeditationOverviewStart());

      const response = await fetchApi(`/overview-meditation/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchMeditationOverviewSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchMeditationOverviewFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchMeditationOverviewFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationOverviewSlice = createSlice({
  name: 'meditationOverview',
  initialState,
  reducers: {
    fetchMeditationOverviewStart(state) {
      (state.meditationOverviewState.loading = true),
        (state.meditationOverviewState.loading = null);
    },
    fetchMeditationOverviewSuccess(state, action) {
      state.meditationOverviewState.loading = false;
      state.meditationOverviewState.data = action.payload;
      state.meditationOverviewState.error = null;
    },
    fetchMeditationOverviewFailure(state, action) {
      (state.meditationOverviewState.loading = false),
        (state.meditationOverviewState.data = action.payload);
      state.meditationOverviewState.error = null;
    },
    setMeditationOverviewData(state, action) {
      state.meditationOverviewState.data = action.payload;
    },
    updateMeditationOverviewData(state, action) {
      const oldData = state.meditationOverviewState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.meditationOverviewState.data = newData;
      } else {
        state.meditationOverviewState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMeditationOverviewConfigStart(state) {
      state.meditationOverviewState.loading = true;
      state.meditationOverviewState.addEditLoading = true;
      state.meditationOverviewState.error = null;
    },
    addEditMeditationOverviewConfigSuccess(state) {
      state.meditationOverviewState.loading = false;
      state.meditationOverviewState.addEditLoading = false;
      state.meditationOverviewState.error = null;
    },
    addEditMeditationOverviewConfigFailure(state, action) {
      state.meditationOverviewState.loading = false;
      state.meditationOverviewState.loading = false;
      state.meditationOverviewState.error = action.payload;
    }
  }
});

export const {
  addEditMeditationOverviewConfigFailure,
  addEditMeditationOverviewConfigStart,
  addEditMeditationOverviewConfigSuccess,
  fetchMeditationOverviewFailure,
  fetchMeditationOverviewStart,
  fetchMeditationOverviewSuccess,
  setMeditationOverviewData,
  updateMeditationOverviewData
} = meditationOverviewSlice.actions;

export default meditationOverviewSlice.reducer;
