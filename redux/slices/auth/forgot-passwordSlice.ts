import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { cloneDeep } from 'lodash';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { ColumnSpacingIcon } from '@radix-ui/react-icons';

export type IForgotPage = {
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
  ForgotState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IForgotPage | null>
};

//create or update Forgot slice
export const addEditForgotPage = createAsyncThunk<
  any,
  IForgotPage | null,
  { state: RootState }
>(
  'auth/addEditForgot',
  async (forgotPage, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        authForgot: {
          ForgotState: { data }
        }
      } = getState();

      dispatch(addEditForgotStart());

      if (!data) {
        return rejectWithValue('Please Provide Forgot Details');
      }

      const clonedData = cloneDeep(data);

      let updatedData = {} as IForgotPage;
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

      let response = await fetchApi(
        `/auth-config/forgot-password/create-or-update`,
        {
          method: 'POST',
          body: formData
        }
      );

      if (response?.success) {
        dispatch(addEditForgotSuccess());
        dispatch(fetchForgotPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong';
        dispatch(addEditForgotFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong';
      dispatch(addEditForgotFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//fetch Forgot slice
export const fetchForgotPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('auth/fetchForgot', async (_, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchForgotStart());

    const response = await fetchApi(`/auth-config/forgot-password/get`, {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchForgotSuccess(response?.data));
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      dispatch(fetchForgotFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    let errorMsg = error?.message || 'Something Went Wrong';
    dispatch(fetchForgotFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

const forgotSlice = createSlice({
  name: 'forgot',
  initialState,
  reducers: {
    addEditForgotStart(state) {
      state.ForgotState.loading = true;
      state.ForgotState.error = null;
    },
    addEditForgotSuccess(state) {
      state.ForgotState.loading = false;
      state.ForgotState.error = null;
    },
    addEditForgotFailure(state, action) {
      state.ForgotState.loading = false;
      state.ForgotState.error = action.payload;
    },
    fetchForgotStart(state) {
      state.ForgotState.loading = true;
      state.ForgotState.error = null;
    },
    fetchForgotSuccess(state, action) {
      state.ForgotState.loading = false;
      state.ForgotState.data = action.payload;
      state.ForgotState.error = null;
    },
    fetchForgotFailure(state, action) {
      state.ForgotState.loading = false;
      state.ForgotState.error = action.payload;
    },
    updateForgot(state, action) {
      const oldData = state.ForgotState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.ForgotState.data = newData;
      } else {
        state.ForgotState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  addEditForgotStart,
  addEditForgotSuccess,
  addEditForgotFailure,
  fetchForgotStart,
  fetchForgotSuccess,
  fetchForgotFailure,
  updateForgot
} = forgotSlice.actions;

export default forgotSlice.reducer;
