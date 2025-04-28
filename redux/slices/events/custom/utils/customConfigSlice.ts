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

export type ICustomConfig = BaseModel & {
  eventId?: string;
  mainVideoSection?: {
    videoLink?: string;
    active?: boolean;
  };
  headerType?: string;
};

const initialState = {
  customEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ICustomConfig | null>
};

export const addEditCustomEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        customConfig: {
          customEventConfigState: { data }
        }
      } = getState();

      dispatch(addEditCustomEventConfigStart());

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
        `/custom-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditCustomEventConfigSuccess());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
        dispatch(addEditCustomEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!';
      dispatch(addEditCustomEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCustomEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'custom-event-config/fetchCustomEventConfig',
  async (eventId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchCustomEventConfigStart());

      const response = await fetchApi(`/custom-config/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchCustomEventConfigSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchCustomEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchCustomEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const customConfigSlice = createSlice({
  name: 'customEventConfig',
  initialState,
  reducers: {
    fetchCustomEventConfigStart(state) {
      state.customEventConfigState.loading = true;
      state.customEventConfigState.error = null;
    },
    fetchCustomEventConfigSuccess(state, action) {
      state.customEventConfigState.loading = false;
      state.customEventConfigState.data = action.payload;
      state.customEventConfigState.error = null;
    },
    fetchCustomEventConfigFailure(state, action) {
      state.customEventConfigState.loading = false;
      state.customEventConfigState.error = action.payload;
    },
    setCustomEventConfigData(state, action) {
      state.customEventConfigState.data = action.payload;
    },
    updateCustomConfigData(state, action) {
      const oldData = state.customEventConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.customEventConfigState.data = newData;
      } else {
        state.customEventConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditCustomEventConfigStart(state) {
      state.customEventConfigState.loading = true;
      state.customEventConfigState.addEditLoading = true;
      state.customEventConfigState.error = null;
    },
    addEditCustomEventConfigSuccess(state) {
      state.customEventConfigState.loading = false;
      state.customEventConfigState.addEditLoading = false;
      state.customEventConfigState.error = null;
    },
    addEditCustomEventConfigFailure(state, action) {
      state.customEventConfigState.loading = false;
      state.customEventConfigState.addEditLoading = false;
      state.customEventConfigState.error = action.payload;
    }
  }
});

export const {
  addEditCustomEventConfigFailure,
  addEditCustomEventConfigStart,
  addEditCustomEventConfigSuccess,
  fetchCustomEventConfigFailure,
  fetchCustomEventConfigStart,
  fetchCustomEventConfigSuccess,
  setCustomEventConfigData,
  updateCustomConfigData
} = customConfigSlice.actions;

export default customConfigSlice.reducer;
