import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';

export type ISetting = BaseModel & {
  main_logo?: { logo?: string; link?: string };
  google?: { logo?: string; link?: string };
  apple?: { logo?: string; link?: string };
  facebook?: { logo?: string; link?: string };
  instagram?: { logo?: string; link?: string };
  youtube?: { logo?: string; link?: string };
  x?: { logo?: string; link?: string };
};

const initialState = {
  settingState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISetting | null>
};

export const addEditSettingPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('setting/settingpage', async (_, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      config: {
        settingState: { data }
      }
    } = getState();

    dispatch(addEditSettingPageStart());

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    const clonedData = cloneDeep(data);

    if (clonedData) {
      const uploadedLogos = await processNestedFields(clonedData);
      Object.keys(uploadedLogos).forEach((key) => {
        if (clonedData[key]) clonedData[key].logo = uploadedLogos[key];
      });
    }

    // Prepare FormData
    const formData = new FormData();
    Object.entries(clonedData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, JSON.stringify(value));
      }
    });

    let response = await fetchApi('/config/createSetting', {
      method: 'POST',
      body: formData
    });

    if (response?.success) {
      dispatch(addEditSettingSuccess());
      dispatch(setSetting(null));
      // dispatch(fetchSetting(null));
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
      dispatch(addEditSettingFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!';
    dispatch(addEditSettingFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

const settingSlice = createSlice({
  name: 'setting',
  initialState,
  reducers: {
    addEditSettingPageStart(state) {
      state.settingState.loading = true;
      state.settingState.error = null;
    },
    addEditSettingSuccess(state) {
      state.settingState.loading = true;
      state.settingState.error = null;
    },
    addEditSettingFailure(state, action) {
      state.settingState.loading = false;
      state.settingState.error = action.payload;
    },
    setSetting(state, action) {
      state.settingState.data = action.payload;
    }
  }
});

export const {
  addEditSettingFailure,
  addEditSettingPageStart,
  addEditSettingSuccess,
  setSetting
} = settingSlice.actions;
