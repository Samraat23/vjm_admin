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

export type IAnnuallyConfig = BaseModel & {
  eventId?: string;

  mainVideoSection?: {
    videoLink?: string;
    active?: boolean;
  };
  headerType?: string;
};

const initialState = {
  annuallyEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IAnnuallyConfig | null>
};

export const addEditAnnuallyEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annually-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        annuallyEventConfig: {
          annuallyEventConfigState: { data }
        }
      } = getState();

      dispatch(addEditAnnuallyEventConfigStart());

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
        `/annually-event-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditAnnuallyEventConfigSuccess());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
        dispatch(addEditAnnuallyEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!';
      dispatch(addEditAnnuallyEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchAnnuallyEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'annually-event-config/fetchAnnuallyEventConfig',
  async (eventId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchAnnuallyEventConfigStart());
      console.log('eventId page condig data', eventId);
      const response = await fetchApi(`/annually-event-config/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchAnnuallyEventConfigSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchAnnuallyEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchAnnuallyEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const annuallyConfigSlice = createSlice({
  name: 'annuallyConfig',
  initialState,
  reducers: {
    fetchAnnuallyEventConfigStart(state) {
      state.annuallyEventConfigState.loading = true;
      state.annuallyEventConfigState.error = null;
    },
    fetchAnnuallyEventConfigSuccess(state, action) {
      state.annuallyEventConfigState.loading = false;
      state.annuallyEventConfigState.data = action.payload;
      state.annuallyEventConfigState.error = null;
    },
    fetchAnnuallyEventConfigFailure(state, action) {
      state.annuallyEventConfigState.loading = false;
      state.annuallyEventConfigState.error = action.payload;
    },
    setAnnuallyEventConfigData(state, action) {
      state.annuallyEventConfigState.data = action.payload;
    },
    updateAnnuallyConfigData(state, action) {
      const oldData = state.annuallyEventConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.annuallyEventConfigState.data = newData;
      } else {
        state.annuallyEventConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditAnnuallyEventConfigStart(state) {
      state.annuallyEventConfigState.loading = true;
      state.annuallyEventConfigState.addEditLoading = true;
      state.annuallyEventConfigState.error = null;
    },
    addEditAnnuallyEventConfigSuccess(state) {
      state.annuallyEventConfigState.loading = false;
      state.annuallyEventConfigState.addEditLoading = false;
      state.annuallyEventConfigState.error = null;
    },
    addEditAnnuallyEventConfigFailure(state, action) {
      state.annuallyEventConfigState.loading = false;
      state.annuallyEventConfigState.addEditLoading = false;
      state.annuallyEventConfigState.error = action.payload;
    }
  }
});

export const {
  addEditAnnuallyEventConfigFailure,
  addEditAnnuallyEventConfigStart,
  addEditAnnuallyEventConfigSuccess,
  fetchAnnuallyEventConfigFailure,
  fetchAnnuallyEventConfigStart,
  fetchAnnuallyEventConfigSuccess,
  setAnnuallyEventConfigData,
  updateAnnuallyConfigData
} = annuallyConfigSlice.actions;

export default annuallyConfigSlice.reducer;
