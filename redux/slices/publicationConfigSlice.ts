import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';

export type IPublicationConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
    };
    desk: {
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    };
    mob: {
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
  app?: {
    app_images: {
      app_banner_image?: string;
    };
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
  publicationPageConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPublicationConfigPage | null>
};

export const addEditPublicationConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/publicationpage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationConfig: {
          publicationPageConfigState: { data }
        }
      } = getState();

      dispatch(addEditPublicationConfigPageStart());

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
        console.log('The updatedWebContent Value is:', updatedWebContent);
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedFields(
          clonedData.app.app_images || {}
        );
        console.log('The updatedAppContent Value is:', updatedWebContent);
        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      console.log('The data value is in the add Edit List State is:', data);

      let response = await fetchApi(
        '/publication/config/createorupdatepublicationpageconfig',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditPublicationConfigPageSuccess());
        dispatch(setPublicationConfigPage(null));
        dispatch(fetchPublicationConfigPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditPublicationConfigPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPublicationConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPublicationConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publication/publicationconfigpage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchPublicationConfigPageStart());
      const response = await fetchApi(
        `/publication/config/getpublicationpageconfig`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchPublicationConfigPageSuccess(response?.publicationPageData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchPublicationConfigPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchPublicationConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const publicationConfigSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    fetchPublicationConfigPageStart(state) {
      state.publicationPageConfigState.loading = true;
      state.publicationPageConfigState.error = null;
    },
    fetchPublicationConfigPageSuccess(state, action) {
      state.publicationPageConfigState.loading = false;
      state.publicationPageConfigState.data = action.payload;
      state.publicationPageConfigState.error = null;
    },
    fetchPublicationConfigPageFailure(state, action) {
      state.publicationPageConfigState.loading = false;
      state.publicationPageConfigState.error = action.payload;
    },
    setPublicationConfigPage(state, action) {
      state.publicationPageConfigState.data = action.payload;
    },
    updatePublicationConfigPage(state, action) {
      const oldData = state.publicationPageConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.publicationPageConfigState.data = newData;
      } else {
        state.publicationPageConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditPublicationConfigPageStart(state) {
      state.publicationPageConfigState.loading = true;
      state.publicationPageConfigState.error = null;
    },
    addEditPublicationConfigPageSuccess(state) {
      state.publicationPageConfigState.loading = false;
      state.publicationPageConfigState.error = null;
    },
    addEditPublicationConfigPageFailure(state, action) {
      state.publicationPageConfigState.loading = false;
      state.publicationPageConfigState.error = action.payload;
    }
  }
});

export const {
  addEditPublicationConfigPageFailure,
  addEditPublicationConfigPageStart,
  addEditPublicationConfigPageSuccess,
  fetchPublicationConfigPageFailure,
  fetchPublicationConfigPageStart,
  fetchPublicationConfigPageSuccess,
  setPublicationConfigPage,
  updatePublicationConfigPage
} = publicationConfigSlice.actions;

export default publicationConfigSlice.reducer;
