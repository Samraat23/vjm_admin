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

export type ISpecialOverview = BaseModel & {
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
  specialOverviewState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ISpecialOverview | null>
};

export const addEditSpecialOverviewConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        specialOverview: {
          specialOverviewState: { data }
        }
      } = getState();

      dispatch(addEditSpecialOverviewConfigStart());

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
        `/overview-special/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditSpecialOverviewConfigSuccess());
        // dispatch(setSpecialOverviewData(null));
        // dispatch(fetchSpecialOverview(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditSpecialOverviewConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSpecialOverviewConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpecialOverview = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSpecialOverview',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSpecialOverviewStart());

      const response = await fetchApi(`/overview-special/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSpecialOverviewSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSpecialOverviewFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSpecialOverviewFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const specialOverviewSlice = createSlice({
  name: 'specialOverview',
  initialState,
  reducers: {
    fetchSpecialOverviewStart(state) {
      (state.specialOverviewState.loading = true),
        (state.specialOverviewState.loading = null);
    },
    fetchSpecialOverviewSuccess(state, action) {
      state.specialOverviewState.loading = false;
      state.specialOverviewState.data = action.payload;
      state.specialOverviewState.error = null;
    },
    fetchSpecialOverviewFailure(state, action) {
      (state.specialOverviewState.loading = false),
        (state.specialOverviewState.data = action.payload);
      state.specialOverviewState.error = null;
    },
    setSpecialOverviewData(state, action) {
      state.specialOverviewState.data = action.payload;
    },
    updateSpecialOverviewData(state, action) {
      const oldData = state.specialOverviewState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.specialOverviewState.data = newData;
      } else {
        state.specialOverviewState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSpecialOverviewConfigStart(state) {
      state.specialOverviewState.loading = true;
      state.specialOverviewState.addEditLoading = true;
      state.specialOverviewState.error = null;
    },
    addEditSpecialOverviewConfigSuccess(state) {
      state.specialOverviewState.loading = false;
      state.specialOverviewState.addEditLoading = false;
      state.specialOverviewState.error = null;
    },
    addEditSpecialOverviewConfigFailure(state, action) {
      state.specialOverviewState.loading = false;
      state.specialOverviewState.loading = false;
      state.specialOverviewState.error = action.payload;
    }
  }
});

export const {
  addEditSpecialOverviewConfigFailure,
  addEditSpecialOverviewConfigStart,
  addEditSpecialOverviewConfigSuccess,
  fetchSpecialOverviewFailure,
  fetchSpecialOverviewStart,
  fetchSpecialOverviewSuccess,
  setSpecialOverviewData,
  updateSpecialOverviewData
} = specialOverviewSlice.actions;

export default specialOverviewSlice.reducer;
