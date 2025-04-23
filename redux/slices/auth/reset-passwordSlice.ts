import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { cloneDeep } from 'lodash';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { ColumnSpacingIcon } from '@radix-ui/react-icons';

export type IResetPage = {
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
  ResetState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IResetPage | null>
};

//create or update Reset slice
export const addEditResetPage = createAsyncThunk<
  any,
  IResetPage | null,
  { state: RootState }
>(
  'auth/addEditReset',
  async (resetPage, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        authReset: {
          ResetState: { data }
        }
      } = getState();

      dispatch(addEditResetStart());

      if (!data) {
        return rejectWithValue('Please Provide Reset Details');
      }

      const clonedData = cloneDeep(data);

      let updatedData = {} as IResetPage;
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
        `/auth-config/reset-password/create-or-update`,
        {
          method: 'POST',
          body: formData
        }
      );

      if (response?.success) {
        dispatch(addEditResetSuccess());
        dispatch(fetchResetPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong';
        dispatch(addEditResetFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong';
      dispatch(addEditResetFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//fetch Reset slice
export const fetchResetPage = createAsyncThunk<any, null, { state: RootState }>(
  'auth/fetchReset',
  async (_, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchResetStart());

      const response = await fetchApi(`/auth-config/reset-password/get`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(fetchResetSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchResetFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchResetFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const resetSlice = createSlice({
  name: 'reset',
  initialState,
  reducers: {
    addEditResetStart(state) {
      state.ResetState.loading = true;
      state.ResetState.error = null;
    },
    addEditResetSuccess(state) {
      state.ResetState.loading = false;
      state.ResetState.error = null;
    },
    addEditResetFailure(state, action) {
      state.ResetState.loading = false;
      state.ResetState.error = action.payload;
    },
    fetchResetStart(state) {
      state.ResetState.loading = true;
      state.ResetState.error = null;
    },
    fetchResetSuccess(state, action) {
      state.ResetState.loading = false;
      state.ResetState.data = action.payload;
      state.ResetState.error = null;
    },
    fetchResetFailure(state, action) {
      state.ResetState.loading = false;
      state.ResetState.error = action.payload;
    },
    updateReset(state, action) {
      const oldData = state.ResetState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.ResetState.data = newData;
      } else {
        state.ResetState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  addEditResetStart,
  addEditResetSuccess,
  addEditResetFailure,
  fetchResetStart,
  fetchResetSuccess,
  fetchResetFailure,
  updateReset
} = resetSlice.actions;

export default resetSlice.reducer;
