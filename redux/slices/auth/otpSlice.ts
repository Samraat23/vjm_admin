import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { cloneDeep } from 'lodash';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { ColumnSpacingIcon } from '@radix-ui/react-icons';

export type IOTPPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  logoImage?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    title: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
  };
  app?: {
    title: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
  };
};

const initialState = {
  OTPState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IOTPPage | null>
};

//create or update OTP slice
export const addEditOTPPage = createAsyncThunk<
  any,
  IOTPPage | null,
  { state: RootState }
>(
  'auth/addEditOTP',
  async (OTPPage, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        authOTP: {
          OTPState: { data }
        }
      } = getState();

      dispatch(addEditOTPStart());

      if (!data) {
        return rejectWithValue('Please Provide OTP Details');
      }

      const clonedData = cloneDeep(data);

      let updatedData = {} as IOTPPage;
      if (clonedData) {
        updatedData = await processNestedAWSFields(clonedData);
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: updatedData.metaTitle,
        metaDescription: updatedData.metaDescription,
        metaKeyword: updatedData.metaKeyword,
        customCode: updatedData.customCode,
        seoImage: updatedData.seoImage,
        logoImage: updatedData.logoImage,
        web: updatedData.web ? JSON.stringify(updatedData.web) : undefined,
        app: updatedData.app ? JSON.stringify(updatedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(`/auth-config/otp/create-or-update`, {
        method: 'POST',
        body: formData
      });

      if (response?.success) {
        dispatch(addEditOTPSuccess());
        dispatch(fetchOTPPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong';
        dispatch(addEditOTPFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong';
      dispatch(addEditOTPFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//fetch OTP slice
export const fetchOTPPage = createAsyncThunk<any, null, { state: RootState }>(
  'auth/fetchOTP',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchOTPStart());

      const response = await fetchApi(`/auth-config/otp/get`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(fetchOTPSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchOTPFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchOTPFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const otpSlice = createSlice({
  name: 'otp',
  initialState,
  reducers: {
    addEditOTPStart(state) {
      state.OTPState.loading = true;
      state.OTPState.error = null;
    },
    addEditOTPSuccess(state) {
      state.OTPState.loading = false;
      state.OTPState.error = null;
    },
    addEditOTPFailure(state, action) {
      state.OTPState.loading = false;
      state.OTPState.error = action.payload;
    },
    fetchOTPStart(state) {
      state.OTPState.loading = true;
      state.OTPState.error = null;
    },
    fetchOTPSuccess(state, action) {
      state.OTPState.loading = false;
      state.OTPState.data = action.payload;
      state.OTPState.error = null;
    },
    fetchOTPFailure(state, action) {
      state.OTPState.loading = false;
      state.OTPState.error = action.payload;
    },
    updateOTP(state, action) {
      const oldData = state.OTPState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.OTPState.data = newData;
      } else {
        state.OTPState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  addEditOTPStart,
  addEditOTPSuccess,
  addEditOTPFailure,
  fetchOTPStart,
  fetchOTPSuccess,
  fetchOTPFailure,
  updateOTP
} = otpSlice.actions;

export default otpSlice.reducer;
