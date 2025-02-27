import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';

export type ISetting = BaseModel & {
  img: {
    dark_logo?: string;
    light_logo?: string;
    fav_icon?: string;
    advertisement_image?: string;
    donation?: string;
  };
  general: {
    copyright?: string;
  };
  app: {
    play_store_link?: string;
    app_store_link?: string;
    spotify_link?: string;
    soundcloud_link?: string;
  };
  social_links: {
    facebook: string;
    instagram: string;
    youtube: string;
    x: string;
  };
  seo: {
    metaTitle: string;
    metaDescription: string;
    metaKeyword: string;
  };
  contactUs: {
    shortDescription: {
      en: string;
      hi: string;
    };
    address: {
      en: string;
      hi: string;
    };
    contact: string;
    eMail: string;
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

    const response = await fetchApi('/setting/getSetting', {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchSettingSuccess(response?.data));
      return response.data;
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

    console.log('kcbkhabscb', data);

    const clonedData = cloneDeep(data);

    let imagesALl = {};

    if (clonedData.img) {
      imagesALl = await processNestedFields(clonedData.img || {});

      clonedData.img = imagesALl;
    }

    // Prepare FormData
    const formData = new FormData();
    const reqData: any = {
      img: clonedData.img ? JSON.stringify(clonedData.img) : undefined,
      general: clonedData.general
        ? JSON.stringify(clonedData.general)
        : undefined,
      app: clonedData.app ? JSON.stringify(clonedData.app) : undefined,
      social_links: clonedData.social_links
        ? JSON.stringify(clonedData.social_links)
        : undefined,
      seo: clonedData.seo ? JSON.stringify(clonedData.seo) : undefined,
      contactUs: clonedData.contactUs
        ? JSON.stringify(clonedData.contactUs)
        : undefined
    };
    Object.entries(reqData).forEach(([key, value]) => {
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
      dispatch(fetchSetting(null));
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
      state.settingState.error = null;
    },
    fetchSettingFailure(state, action) {
      state.settingState.loading = false;
      state.settingState.error = action.payload;
    },
    updateSetting(state, action) {
      const oldData = state.settingState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.settingState.data = {
          ...newData,
          img: newData.img || {
            dark_logo: '',
            light_logo: '',
            fav_icon: '',
            advertisement_image: ''
          },
          general: newData.general || { copyright: '' },
          app: newData.app || { play_store_link: '', app_store_link: '' },
          social_links: newData.social_links || {
            facebook: '',
            instagram: '',
            youtube: '',
            x: ''
          },
          seo: newData.seo || {
            metaTitle: '',
            metaDescription: '',
            metaKeyword: ''
          },
          contactUs: newData.contactUs || {
            shortDescription: { en: '', hi: '' },
            address: { en: '', hi: '' },
            contact: '',
            eMail: ''
          }
        };
      } else {
        state.settingState.data = { ...oldData, ...action.payload };
      }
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
  fetchSettingFailure,
  updateSetting
} = settingSlice.actions;

export default settingSlice.reducer;
