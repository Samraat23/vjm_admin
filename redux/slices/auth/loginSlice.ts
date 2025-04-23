import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { cloneDeep } from 'lodash';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { ColumnSpacingIcon } from '@radix-ui/react-icons';

export type ILoginPage = {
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
  LoginState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ILoginPage | null>
};

//create or update login slice
export const addEditLoginPage = createAsyncThunk<
  any,
  ILoginPage | null,
  { state: RootState }
>(
  'auth/addEditLogin',
  async (loginPage, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        authLogin: {
          LoginState: { data }
        }
      } = getState();

      dispatch(addEditLoginStart());

      if (!data) {
        return rejectWithValue('Please Provide Login Details');
      }

      const clonedData = cloneDeep(data);

      let updatedData = {} as ILoginPage;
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

      console.log('data', reqData);

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(`/auth-config/login/create-or-update`, {
        method: 'POST',
        body: formData
      });

      if (response?.success) {
        dispatch(addEditLoginSuccess());
        dispatch(fetchLoginPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong';
        dispatch(addEditLoginFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong';
      dispatch(addEditLoginFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//fetch login slice
export const fetchLoginPage = createAsyncThunk<any, null, { state: RootState }>(
  'auth/fetchLogin',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchLoginStart());

      const response = await fetchApi(`/auth-config/login/get`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(fetchLoginSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchLoginFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchLoginFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    addEditLoginStart(state) {
      state.LoginState.loading = true;
      state.LoginState.error = null;
    },
    addEditLoginSuccess(state) {
      state.LoginState.loading = false;
      state.LoginState.error = null;
    },
    addEditLoginFailure(state, action) {
      state.LoginState.loading = false;
      state.LoginState.error = action.payload;
    },
    fetchLoginStart(state) {
      state.LoginState.loading = true;
      state.LoginState.error = null;
    },
    fetchLoginSuccess(state, action) {
      state.LoginState.loading = false;
      state.LoginState.data = action.payload;
      state.LoginState.error = null;
    },
    fetchLoginFailure(state, action) {
      state.LoginState.loading = false;
      state.LoginState.error = action.payload;
    },
    updateLogin(state, action) {
      const oldData = state.LoginState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.LoginState.data = newData;
      } else {
        state.LoginState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  addEditLoginStart,
  addEditLoginSuccess,
  addEditLoginFailure,
  fetchLoginStart,
  fetchLoginSuccess,
  fetchLoginFailure,
  updateLogin
} = loginSlice.actions;

export default loginSlice.reducer;
