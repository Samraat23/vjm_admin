import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';

export type ISetting = BaseModel & {
  general: {
    dark_logo: { type: string };
    light_logo: { type: String };
    fav_icon: { type: String };
    copyright: { type: string };
  };
  app: {
    play_store_link: { type: String };
    app_store_link: { type: String };
  };
  social_links: {
    facebook: { type: String };
    instagram: { type: String };
    youtube: { type: String };
    x: { type: String };
  };
};

const initialState = {
  settingState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISetting | null>
};

export const fetchSetting = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('setting/fetchSetting', async (_, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchSettingStart());
    console.log('set 1');
    const response = await fetchApi('/setting/getSetting', {
      method: 'GET'
    });

    console.log('set 2', response);

    if (response?.success) {
      dispatch(fetchSettingSuccess(response.setting));
      return response.setting;
    } else {
      const errorMsg = response?.message ?? 'Failed to fetch settings!';
      dispatch(fetchSettingFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Failed to fetch settings!';
    dispatch(fetchSettingFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const addEditSettingPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('setting/settingpage', async (_, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      settings: {
        settingState: { data }
      }
    } = getState();

    dispatch(addEditSettingPageStart());

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    const clonedData = cloneDeep(data);

    console.log('this s a cload data', clonedData);

    console.log('start 1');

    if (clonedData) {
      console.log('start 2');
      const uploadedLogos = await processNestedFields(clonedData);
      console.log('start 3', uploadedLogos);
      Object.keys(uploadedLogos).forEach((key) => {
        if (
          clonedData[key as keyof ISetting] &&
          typeof clonedData[key as keyof ISetting] === 'object'
        ) {
          (clonedData[key as keyof ISetting] as any).logo = uploadedLogos[key];
        }
      });

      console.log('start 5');
    }

    console.log('start 6');

    // Prepare FormData
    const formData = new FormData();
    Object.entries(clonedData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as string | Blob);
      }
    });

    console.log('this is formData ', formData);
    let response = await fetchApi('/setting/createOrUpdateSetting', {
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
      state.settingState.loading = false;
      state.settingState.error = null;
    },
    addEditSettingFailure(state, action) {
      state.settingState.loading = false;
      state.settingState.error = action.payload;
    },
    setSetting(state, action) {
      state.settingState.data = action.payload;
    },
    fetchSettingStart(state) {
      state.settingState.loading = true;
      state.settingState.error = null;
    },
    fetchSettingSuccess(state, action) {
      state.settingState.loading = false;
      state.settingState.data = action.payload;
    },
    fetchSettingFailure(state, action) {
      state.settingState.loading = false;
      state.settingState.error = action.payload;
    }
  }
});

export const {
  addEditSettingFailure,
  addEditSettingPageStart,
  addEditSettingSuccess,
  setSetting,
  fetchSettingStart,
  fetchSettingSuccess,
  fetchSettingFailure
} = settingSlice.actions;

export default settingSlice.reducer;
