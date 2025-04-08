import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { uploadAWSFile } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IMeditationEvent = BaseModel & {
  name?: string;
  slug?: string;
  backgroundType?: string;
  value?: string | File;
  scrollId?: string;
  featheredImage?: string;
  featheredImageAlignment?: string;
  buttonStatus?: boolean;
  buttonTitle?: {
    en?: string;
    hi?: string;
  };
  buttonLink?: string;
  buttonAlignment?: string;
  buttonTitleColor?: string;
  buttonBackgroundColor?: string;
  buttonIcon?: string;

  contentSection?: {
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  }[];

  headerSectionStatus?: boolean;
  headerContent?: {
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
  };
};

const initialState = {
  meditationEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMeditationEvent | null>
};

//add or edit Meditation Slice
export const addEditMeditationEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationEvents: {
          meditationEventState: { data }
        }
      } = getState();

      dispatch(addEditMeditationEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const clonedData = cloneDeep(data);

      if (
        clonedData.backgroundType === 'image' &&
        clonedData?.value instanceof File
      ) {
        const updatedUrl = await uploadAWSFile(clonedData.value);
        clonedData.value = updatedUrl;
      }

      const formData = new FormData();
      const reqData: any = {
        name: clonedData.name,
        slug: clonedData.slug,
        backgroundType: clonedData.backgroundType,
        value: clonedData.value,
        scrollId: clonedData.scrollId,
        featheredImage: clonedData.featheredImage,
        featheredImageAlignment: clonedData.featheredImageAlignment,
        buttonStatus: clonedData.buttonStatus,
        buttonTitle: clonedData.buttonTitle,
        buttonLink: clonedData.buttonLink,
        buttonAlignment: clonedData.buttonAlignment,
        buttonTitleColor: clonedData.buttonTitleColor,
        buttonBackgroundColor: clonedData.buttonBackgroundColor,
        buttonIcon: clonedData.buttonIcon,
        contentSection: clonedData.contentSection,
        headerSectionStatus: clonedData.headerSectionStatus,
        headerContent: clonedData.headerContent
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });
      let response = await fetchApi('/meditation-events/create-or-update', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditMeditationEventListSuccess());
        dispatch(fetchMeditationEventList(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditMeditationEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMeditationEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Get all Meditation Event
export const fetchMeditationEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-events/fetchMeditationEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchMeditationEventListStart());

      const response = await fetchApi(`/meditation-events/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchMeditationEventListSuccess(response?.galleryList));
        return response;
      } else {
        const errorMsg = response?.message ?? 'Something Went Wrong!!';
        dispatch(fetchMeditationEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchMeditationEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationEventSlice = createSlice({
  name: 'meditationEvents',
  initialState,
  reducers: {
    setMeditationEventListData(state, action) {
      state.meditationEventState.data = action.payload;
    },
    updateMeditationEventListData(state, action) {
      const oldData = state.meditationEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.meditationEventState.data = newData;
      } else {
        state.meditationEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMeditationEventListStart(state) {
      state.meditationEventState.loading = true;
      state.meditationEventState.error = null;
    },
    addEditMeditationEventListSuccess(state) {
      state.meditationEventState.loading = false;
      state.meditationEventState.error = null;
    },
    addEditMeditationEventListFailure(state, action) {
      state.meditationEventState.loading = false;
      state.meditationEventState.error = action.payload;
    },

    //list event

    fetchMeditationEventListStart(state) {
      state.meditationEventState.loading = true;
      state.meditationEventState.error = null;
    },
    fetchMeditationEventListSuccess(state, action) {
      state.meditationEventState.loading = false;
      state.meditationEventState.data = action.payload;
      state.meditationEventState.error = null;
    },
    fetchMeditationEventListFailure(state, action) {
      state.meditationEventState.loading = false;
      state.meditationEventState.error = action.payload;
    },
    fetchMeditationEventExportLoading(state, action) {
      state.meditationEventState.loading = action.payload;
    }
  }
});

export const {
  setMeditationEventListData,
  updateMeditationEventListData,
  addEditMeditationEventListStart,
  addEditMeditationEventListSuccess,
  addEditMeditationEventListFailure,
  fetchMeditationEventListStart,
  fetchMeditationEventListSuccess,
  fetchMeditationEventListFailure,
  fetchMeditationEventExportLoading
} = meditationEventSlice.actions;
export default meditationEventSlice.reducer;
