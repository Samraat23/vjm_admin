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

export type ISpecialConfig = BaseModel & {
  aboutSpecialEvent?: {
    active?: boolean;
  };
  specialMidSection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  };
  specialCulturalSection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  };
  specialExtraDetailsSection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  };
  competitionSpecialEventSection?: {
    active?: boolean;
  };
  mainVideoSection?: {
    active?: boolean;
    videoLink?: string;
  };
  whyJoinEventSection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
  };
  faqSection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
  };
  gallerySection?: {
    active?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
  };

  eventId?: string;
};

const initialState = {
  specialEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ISpecialConfig | null>
};

export const addEditSpecialEvnetConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        specialEventConfig: {
          specialEventConfigState: { data }
        }
      } = getState();

      dispatch(addEditSpecialEvnetConfigStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      const formData = new FormData();
      const reqData: any = {
        aboutSpecialEvent: clonedData.aboutSpecialEvent
          ? JSON.stringify(clonedData.aboutSpecialEvent)
          : JSON.stringify({ active: false }),
        specialMidSection: clonedData.specialMidSection
          ? JSON.stringify(clonedData.specialMidSection)
          : JSON.stringify({ active: false }),
        specialExtraDetailsSection: clonedData.specialExtraDetailsSection
          ? JSON.stringify(clonedData.specialExtraDetailsSection)
          : JSON.stringify({ active: false }),
        specialCulturalSection: clonedData.specialCulturalSection
          ? JSON.stringify(clonedData.specialCulturalSection)
          : JSON.stringify({ active: false }),
        competitionSpecialEventSection:
          clonedData.competitionSpecialEventSection
            ? JSON.stringify(clonedData.competitionSpecialEventSection)
            : JSON.stringify({ active: false }),
        mainVideoSection: clonedData.mainVideoSection
          ? JSON.stringify(clonedData.mainVideoSection)
          : JSON.stringify({ active: false }),
        whyJoinEventSection: clonedData.whyJoinEventSection
          ? JSON.stringify(clonedData.whyJoinEventSection)
          : JSON.stringify({ active: false }),
        faqSection: clonedData.faqSection
          ? JSON.stringify(clonedData.faqSection)
          : JSON.stringify({ active: false }),
        gallerySection: clonedData.gallerySection
          ? JSON.stringify(clonedData.gallerySection)
          : JSON.stringify({ active: false })
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        `/special-event-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditSpecialEvnetConfigSuccess());
        // dispatch(setSpecialEventConfigData(null));
        // dispatch(fetchSpecialEventConfig(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditSpecialEvnetConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSpecialEvnetConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpecialEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSpecialEventConfig',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSpecialEventConfigStart());

      const response = await fetchApi(`/special-event-config/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSpecialEventConfigSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSpecialEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSpecialEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const specialConfigSlice = createSlice({
  name: 'specialConfig',
  initialState,
  reducers: {
    fetchSpecialEventConfigStart(state) {
      (state.specialEventConfigState.loading = true),
        (state.specialEventConfigState.loading = null);
    },
    fetchSpecialEventConfigSuccess(state, action) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.data = action.payload;
      state.specialEventConfigState.error = null;
    },
    fetchSpecialEventConfigFailure(state, action) {
      (state.specialEventConfigState.loading = false),
        (state.specialEventConfigState.data = action.payload);
      state.specialEventConfigState.error = null;
    },
    setSpecialEventConfigData(state, action) {
      state.specialEventConfigState.data = action.payload;
    },
    updateSpecialConfigData(state, action) {
      const oldData = state.specialEventConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.specialEventConfigState.data = newData;
      } else {
        state.specialEventConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSpecialEvnetConfigStart(state) {
      state.specialEventConfigState.loading = true;
      state.specialEventConfigState.addEditLoading = true;
      state.specialEventConfigState.error = null;
    },
    addEditSpecialEvnetConfigSuccess(state) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.addEditLoading = false;
      state.specialEventConfigState.error = null;
    },
    addEditSpecialEvnetConfigFailure(state, action) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.error = action.payload;
    }
  }
});

export const {
  addEditSpecialEvnetConfigFailure,
  addEditSpecialEvnetConfigStart,
  addEditSpecialEvnetConfigSuccess,
  fetchSpecialEventConfigFailure,
  fetchSpecialEventConfigStart,
  fetchSpecialEventConfigSuccess,
  setSpecialEventConfigData,
  updateSpecialConfigData
} = specialConfigSlice.actions;

export default specialConfigSlice.reducer;
