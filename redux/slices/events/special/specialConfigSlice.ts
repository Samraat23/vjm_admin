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

export type ISpecialConfig = BaseModel & {
  eventId?: string;
  mainVideoSection?: {
    videoLink?: string;
    active?: boolean;
  };
  headerType?: string;
};

const initialState = {
  specialEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ISpecialConfig | null>
};

export const addEditSpecialEventConfig = createAsyncThunk<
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

      dispatch(addEditSpecialEventConfigStart());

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
        `/special-event-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditSpecialEventConfigSuccess());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
        dispatch(addEditSpecialEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!';
      dispatch(addEditSpecialEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpecialEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event-config/fetchSpecialEventConfig',
  async (eventId, { dispatch, rejectWithValue }) => {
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
  name: 'specialEventConfig',
  initialState,
  reducers: {
    fetchSpecialEventConfigStart(state) {
      state.specialEventConfigState.loading = true;
      state.specialEventConfigState.error = null;
    },
    fetchSpecialEventConfigSuccess(state, action) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.data = action.payload;
      state.specialEventConfigState.error = null;
    },
    fetchSpecialEventConfigFailure(state, action) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.error = action.payload;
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
    addEditSpecialEventConfigStart(state) {
      state.specialEventConfigState.loading = true;
      state.specialEventConfigState.addEditLoading = true;
      state.specialEventConfigState.error = null;
    },
    addEditSpecialEventConfigSuccess(state) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.addEditLoading = false;
      state.specialEventConfigState.error = null;
    },
    addEditSpecialEventConfigFailure(state, action) {
      state.specialEventConfigState.loading = false;
      state.specialEventConfigState.addEditLoading = false;
      state.specialEventConfigState.error = action.payload;
    }
  }
});

export const {
  addEditSpecialEventConfigFailure,
  addEditSpecialEventConfigStart,
  addEditSpecialEventConfigSuccess,
  fetchSpecialEventConfigFailure,
  fetchSpecialEventConfigStart,
  fetchSpecialEventConfigSuccess,
  setSpecialEventConfigData,
  updateSpecialConfigData
} = specialConfigSlice.actions;

export default specialConfigSlice.reducer;
