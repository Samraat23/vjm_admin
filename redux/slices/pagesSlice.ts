import { BaseModel, BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';

export type IBanner = BaseModel & {
  web?: {
    web_images: {
      background_img?: string;
      meditation_img?: string;
      right_image?: string;
      single_image?: string;
      maharaj_ji_img?: string;
      laptop?: string;
    };
    title: {
      en: string;
      hi: string;
    };
    sub_title: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    right_content: {
      en: string;
      hi: string;
    };
    single_content: {
      en: string;
      hi: string;
    };
    mharaj_name: {
      en: string;
      hi: string;
    };
  };
};

export type ITermConditions = BaseModel & {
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

export type IPrivacyPolicys = BaseModel & {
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
  bannerState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IBanner | null>,
  termConditionsState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ITermConditions | null>,
  privacyPolicysState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPrivacyPolicys | null>
};

export const addEditBannerPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'pages/bannerpage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        pages: {
          bannerState: { data }
        }
      } = getState();

      dispatch(addEditBannerPageStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      console.log('this is a data from pages', data);
      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi('/pages/createorupdatebanner', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditBannerPageSuccess());
        dispatch(setBannerPage(null));
        dispatch(fetchBannerPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditBannerPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditBannerPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchBannerPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pages/bannerpage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchBannerPageStart());
      const response = await fetchApi(`/pages/getbanner`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchBannerPageSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchBannerPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchBannerPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPrivacyPolicysPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'pages/privacyPolicyspage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        pages: {
          privacyPolicysState: { data }
        }
      } = getState();

      dispatch(addEditPrivacyPolicysPageStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const clonedData = cloneDeep(data);

      const formData = new FormData();
      const reqData: any = {
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi('/pages/privacypolicys/create', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditPrivacyPolicysPageSuccess());
        dispatch(setPrivacyPolicysPage(null));
        dispatch(fetchPrivacyPolicysPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditPrivacyPolicysPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPrivacyPolicysPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPrivacyPolicysPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pages/privacyPolicyspage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchPrivacyPolicysPageStart());
      const response = await fetchApi(`/pages/privacypolicys/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchPrivacyPolicysPageSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchPrivacyPolicysPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchPrivacyPolicysPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditTermConditionsPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'pages/termConditions',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        pages: {
          termConditionsState: { data }
        }
      } = getState();

      dispatch(addEditTermConditionsPageStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      console.log('kasbckabsc', data);
      const clonedData = cloneDeep(data);

      const formData = new FormData();
      const reqData: any = {
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      console.log('web clonedData data', reqData);
      console.log('pop1');
      Object.entries(reqData).forEach(([key, value]) => {
        console.log('pop2', key, value);
        if (value !== undefined && value !== null) {
          console.log('pop3');
          formData.append(key, value as string | Blob);
        }
        console.log('pop4');
      });

      console.log('ljcnan', formData);

      let response = await fetchApi('/pages/termconditions/create', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditTermConditionsPageSuccess());
        dispatch(setTermConditionsPage(null));
        dispatch(fetchTermConditionsPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditTermConditionsPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditTermConditionsPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchTermConditionsPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pages/TermConditionspage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchTermConditionsPageStart());
      const response = await fetchApi(`/pages/termconditions/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchTermConditionsPageSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchTermConditionsPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchTermConditionsPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const bannerSlice = createSlice({
  name: 'pages',
  initialState,
  reducers: {
    fetchBannerPageStart(state) {
      state.bannerState.loading = true;
      state.bannerState.error = null;
    },
    fetchBannerPageSuccess(state, action) {
      state.bannerState.loading = false;
      state.bannerState.data = action.payload;
      state.bannerState.error = null;
    },
    fetchBannerPageFailure(state, action) {
      state.bannerState.loading = false;
      state.bannerState.error = action.payload;
    },
    setBannerPage(state, action) {
      state.bannerState.data = action.payload;
    },
    updateBannerPage(state, action) {
      const oldData = state.bannerState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.bannerState.data = newData;
      } else {
        state.bannerState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditBannerPageStart(state) {
      state.bannerState.loading = true;
      state.bannerState.error = null;
    },
    addEditBannerPageSuccess(state) {
      state.bannerState.loading = false;
      state.bannerState.error = null;
    },
    addEditBannerPageFailure(state, action) {
      state.bannerState.loading = false;
      state.bannerState.error = action.payload;
    },

    fetchTermConditionsPageStart(state) {
      state.termConditionsState.loading = true;
      state.termConditionsState.error = null;
    },
    fetchTermConditionsPageSuccess(state, action) {
      state.termConditionsState.loading = false;
      state.termConditionsState.data = action.payload;
      state.termConditionsState.error = null;
    },
    fetchTermConditionsPageFailure(state, action) {
      state.termConditionsState.loading = false;
      state.termConditionsState.error = action.payload;
    },
    setTermConditionsPage(state, action) {
      state.termConditionsState.data = action.payload;
    },
    updateTermConditionsPage(state, action) {
      const oldData = state.termConditionsState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.termConditionsState.data = newData;
      } else {
        state.termConditionsState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditTermConditionsPageStart(state) {
      state.termConditionsState.loading = true;
      state.termConditionsState.error = null;
    },
    addEditTermConditionsPageSuccess(state) {
      state.termConditionsState.loading = false;
      state.termConditionsState.error = null;
    },
    addEditTermConditionsPageFailure(state, action) {
      state.termConditionsState.loading = false;
      state.termConditionsState.error = action.payload;
    },

    fetchPrivacyPolicysPageStart(state) {
      state.privacyPolicysState.loading = true;
      state.privacyPolicysState.error = null;
    },
    fetchPrivacyPolicysPageSuccess(state, action) {
      state.privacyPolicysState.loading = false;
      state.privacyPolicysState.data = action.payload;
      state.privacyPolicysState.error = null;
    },
    fetchPrivacyPolicysPageFailure(state, action) {
      state.privacyPolicysState.loading = false;
      state.privacyPolicysState.error = action.payload;
    },
    setPrivacyPolicysPage(state, action) {
      state.privacyPolicysState.data = action.payload;
    },
    updatePrivacyPolicysPage(state, action) {
      const oldData = state.privacyPolicysState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.privacyPolicysState.data = newData;
      } else {
        state.privacyPolicysState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditPrivacyPolicysPageStart(state) {
      state.privacyPolicysState.loading = true;
      state.privacyPolicysState.error = null;
    },
    addEditPrivacyPolicysPageSuccess(state) {
      state.privacyPolicysState.loading = false;
      state.privacyPolicysState.error = null;
    },
    addEditPrivacyPolicysPageFailure(state, action) {
      state.privacyPolicysState.loading = false;
      state.privacyPolicysState.error = action.payload;
    }
  }
});

export const {
  addEditBannerPageFailure,
  addEditBannerPageStart,
  addEditBannerPageSuccess,
  fetchBannerPageFailure,
  fetchBannerPageStart,
  fetchBannerPageSuccess,
  setBannerPage,
  updateBannerPage,

  addEditTermConditionsPageFailure,
  addEditTermConditionsPageStart,
  addEditTermConditionsPageSuccess,
  fetchTermConditionsPageFailure,
  fetchTermConditionsPageStart,
  fetchTermConditionsPageSuccess,
  setTermConditionsPage,
  updateTermConditionsPage,

  addEditPrivacyPolicysPageFailure,
  addEditPrivacyPolicysPageStart,
  addEditPrivacyPolicysPageSuccess,
  fetchPrivacyPolicysPageFailure,
  fetchPrivacyPolicysPageStart,
  fetchPrivacyPolicysPageSuccess,
  setPrivacyPolicysPage,
  updatePrivacyPolicysPage
} = bannerSlice.actions;

export default bannerSlice.reducer;
