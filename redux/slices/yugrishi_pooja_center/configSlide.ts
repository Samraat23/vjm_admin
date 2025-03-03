import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IMainConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  web?: {
    web_images?: {
      video_banner_image?: string;
      online_pooja_image?: string;
      offline_pooja_image?: string;
    };
    overviewSection?: {
      title?: {
        en?: string;
        hi?: string;
      };
      shortDescription?: {
        en?: string;
        hi?: string;
      };
      fullDescription?: {
        en?: string;
        hi?: string;
      };
    };
    videoSection?: {
      video_link?: string;
    };
    poojaModelSection?: {
      mainTitle: {
        en: string;
        hi: string;
      };
      onlinePoojaTitle: {
        en: string;
        hi: string;
      };
      offlinePoojaTitle: {
        en: string;
        hi: string;
      };
    };
  };
};

const initialState = {
  mainPageConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMainConfigPage | null>
};

export const addEditMainConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/mainpage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaConfig: {
          mainPageConfigState: { data }
        }
      } = getState();

      dispatch(addEditMainConfigPageStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }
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
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi('/pooja/config/create', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditMainConfigPageSuccess());
        dispatch(setMainConfigPage(null));
        dispatch(fetchMainConfigPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditMainConfigPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMainConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMainConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'main/mainconfigpage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchMainConfigPageStart());
      const response = await fetchApi(`/pooja/config/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchMainConfigPageSuccess(response?.mainPageData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchMainConfigPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchMainConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const mainConfigSlice = createSlice({
  name: 'mainConfig',
  initialState,
  reducers: {
    fetchMainConfigPageStart(state) {
      state.mainPageConfigState.loading = true;
      state.mainPageConfigState.error = null;
    },
    fetchMainConfigPageSuccess(state, action) {
      state.mainPageConfigState.loading = false;
      state.mainPageConfigState.data = action.payload;
      state.mainPageConfigState.error = null;
    },
    fetchMainConfigPageFailure(state, action) {
      state.mainPageConfigState.loading = false;
      state.mainPageConfigState.error = action.payload;
    },
    setMainConfigPage(state, action) {
      state.mainPageConfigState.data = action.payload;
    },
    updateMainConfigPage(state, action) {
      const oldData = state.mainPageConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.mainPageConfigState.data = newData;
      } else {
        state.mainPageConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMainConfigPageStart(state) {
      state.mainPageConfigState.loading = true;
      state.mainPageConfigState.error = null;
    },
    addEditMainConfigPageSuccess(state) {
      state.mainPageConfigState.loading = false;
      state.mainPageConfigState.error = null;
    },
    addEditMainConfigPageFailure(state, action) {
      state.mainPageConfigState.loading = false;
      state.mainPageConfigState.error = action.payload;
    }
  }
});

export const {
  addEditMainConfigPageFailure,
  addEditMainConfigPageStart,
  addEditMainConfigPageSuccess,
  fetchMainConfigPageFailure,
  fetchMainConfigPageStart,
  fetchMainConfigPageSuccess,
  setMainConfigPage,
  updateMainConfigPage
} = mainConfigSlice.actions;

export default mainConfigSlice.reducer;
