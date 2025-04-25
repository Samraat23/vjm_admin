import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import {
  processNestedAWSFields,
  uploadAWSFile
} from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IMeditationConfig = BaseModel & {
  eventId?: string;
  mainVideoSection?: {
    videoLink?: string;
    active?: boolean;
  };
  headerType?: string;
};

const initialState = {
  meditationEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IMeditationConfig | null>
};

export const addEditMeditationEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationEventConfig: {
          meditationEventConfigState: { data }
        }
      } = getState();

      dispatch(addEditMeditationEventConfigStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }
      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      if (clonedData.mainVideoSection) {
        clonedData.mainVideoSection = {
          ...clonedData.mainVideoSection,
          active: true
        };
      }
      const formData = new FormData();
      const reqData: any = {
        mainVideoSection: clonedData.mainVideoSection
          ? JSON.stringify(clonedData.mainVideoSection)
          : JSON.stringify({ active: false }),
        headerType: clonedData.headerType
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        `/meditation-event-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditMeditationEventConfigSuccess());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
        dispatch(addEditMeditationEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!';
      dispatch(addEditMeditationEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMeditationEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-event-config/fetchMeditationEventConfig',
  async (eventId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchMeditationEventConfigStart());

      const response = await fetchApi(
        `/meditation-event-config/get/${eventId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchMeditationEventConfigSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchMeditationEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchMeditationEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationConfigSlice = createSlice({
  name: 'meditationEventConfig',
  initialState,
  reducers: {
    fetchMeditationEventConfigStart(state) {
      state.meditationEventConfigState.loading = true;
      state.meditationEventConfigState.error = null;
    },
    fetchMeditationEventConfigSuccess(state, action) {
      state.meditationEventConfigState.loading = false;
      state.meditationEventConfigState.data = action.payload;
      state.meditationEventConfigState.error = null;
    },
    fetchMeditationEventConfigFailure(state, action) {
      state.meditationEventConfigState.loading = false;
      state.meditationEventConfigState.error = action.payload;
    },
    setMeditationEventConfigData(state, action) {
      state.meditationEventConfigState.data = action.payload;
    },
    updateMeditationConfigData(state, action) {
      const oldData = state.meditationEventConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.meditationEventConfigState.data = newData;
      } else {
        state.meditationEventConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMeditationEventConfigStart(state) {
      state.meditationEventConfigState.loading = true;
      state.meditationEventConfigState.addEditLoading = true;
      state.meditationEventConfigState.error = null;
    },
    addEditMeditationEventConfigSuccess(state) {
      state.meditationEventConfigState.loading = false;
      state.meditationEventConfigState.addEditLoading = false;
      state.meditationEventConfigState.error = null;
    },
    addEditMeditationEventConfigFailure(state, action) {
      state.meditationEventConfigState.loading = false;
      state.meditationEventConfigState.addEditLoading = false;
      state.meditationEventConfigState.error = action.payload;
    }
  }
});

export const {
  addEditMeditationEventConfigFailure,
  addEditMeditationEventConfigStart,
  addEditMeditationEventConfigSuccess,
  fetchMeditationEventConfigFailure,
  fetchMeditationEventConfigStart,
  fetchMeditationEventConfigSuccess,
  setMeditationEventConfigData,
  updateMeditationConfigData
} = meditationConfigSlice.actions;

export default meditationConfigSlice.reducer;
