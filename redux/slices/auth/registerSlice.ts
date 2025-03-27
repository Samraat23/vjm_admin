import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { cloneDeep } from 'lodash';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { ColumnSpacingIcon } from '@radix-ui/react-icons';

export type IRegisterPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  logoImage?: string;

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
  RegisterState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IRegisterPage | null>
};

//create or update Register slice
export const addEditRegisterPage = createAsyncThunk<
  any,
  IRegisterPage | null,
  { state: RootState }
>(
  'auth/addEditRegister',
  async (RegisterPage, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        authRegister: {
          RegisterState: { data }
        }
      } = getState();

      dispatch(addEditRegisterStart());

      if (!data) {
        return rejectWithValue('Please Provide Register Details');
      }

      console.log('data is comming', data);

      const clonedData = cloneDeep(data);

      let updatedData = {} as IRegisterPage;
      if (clonedData) {
        updatedData = await processNestedAWSFields(clonedData);
      }
      console.log('The updatedData Value is:', updatedData);

      const formData = new FormData();
      const reqData: any = {
        metaTitle: updatedData.metaTitle,
        metaDescription: updatedData.metaDescription,
        metaKeyword: updatedData.metaKeyword,
        logoImage: updatedData.logoImage,
        web: updatedData.web ? JSON.stringify(updatedData.web) : undefined,
        app: updatedData.app ? JSON.stringify(updatedData.app) : undefined
      };
      console.log('data is comming 2', reqData);

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi('/register/create-or-update', {
        method: 'POST',
        body: formData
      });

      if (response?.success) {
        dispatch(addEditRegisterSuccess());
        dispatch(fetchRegisterPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong';
        dispatch(addEditRegisterFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong';
      dispatch(addEditRegisterFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//fetch Register slice
export const fetchRegisterPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('auth/fetchRegister', async (_, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchRegisterStart());

    const response = await fetchApi(`/register/get`, {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchRegisterSuccess(response?.data));
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      dispatch(fetchRegisterFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    let errorMsg = error?.message || 'Something Went Wrong';
    dispatch(fetchRegisterFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    addEditRegisterStart(state) {
      state.RegisterState.loading = true;
      state.RegisterState.error = null;
    },
    addEditRegisterSuccess(state) {
      state.RegisterState.loading = false;
      state.RegisterState.error = null;
    },
    addEditRegisterFailure(state, action) {
      state.RegisterState.loading = false;
      state.RegisterState.error = action.payload;
    },
    fetchRegisterStart(state) {
      state.RegisterState.loading = true;
      state.RegisterState.error = null;
    },
    fetchRegisterSuccess(state, action) {
      state.RegisterState.loading = false;
      state.RegisterState.data = action.payload;
      state.RegisterState.error = null;
    },
    fetchRegisterFailure(state, action) {
      state.RegisterState.loading = false;
      state.RegisterState.error = action.payload;
    },
    updateRegister(state, action) {
      const oldData = state.RegisterState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.RegisterState.data = newData;
      } else {
        state.RegisterState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  addEditRegisterStart,
  addEditRegisterSuccess,
  addEditRegisterFailure,
  fetchRegisterStart,
  fetchRegisterSuccess,
  fetchRegisterFailure,
  updateRegister
} = registerSlice.actions;

export default registerSlice.reducer;
