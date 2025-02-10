import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';

export type IEbookConfigPage = {
  title?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      thumbnail_image?: string;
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
      fulldescription: {
        en: string;
        hi: string;
      };
      configCardDescription: {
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
      fulldescription: {
        en: string;
        hi: string;
      };
      configCardDescription: {
        en: string;
        hi: string;
      };
    };
  };
  app?: {
    app_images: {
      app_banner_image?: string;
      app_thumbnail_image?: string;
    };
    title: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    configCardDescription: {
      en: string;
      hi: string;
    };
  };
};

const initialState = {
  ebookConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEbookConfigPage | null>
};

export const addEditPublicationConfigEbook = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'publication/ebook',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        ebook: {
          ebookConfigState: { data }
        }
      } = getState();

      dispatch(addEditEbookStart());

      console.log('stap 1', data);

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      console.log('Mine data', data);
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
        title: clonedData.title,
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
        '/publication/ebook/createorupdatepublictionebook',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditEbookSuccess());
        dispatch(setEbook(null));
        dispatch(fetchEbook(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditEbookSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEbookFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEbook = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigprayer',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchEbookStart());

      const response = await fetchApi(
        `/publication/ebook/getpublictionebookconfig`,
        { method: 'GET' }
      );

      console.log('e book response get api', response);
      if (response?.success) {
        dispatch(fetchEbookSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchEbookFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchEbookFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const ebookSlice = createSlice({
  name: 'publication',
  initialState,
  reducers: {
    fetchEbookStart(state) {
      (state.ebookConfigState.loading = true),
        (state.ebookConfigState.loading = null);
    },
    fetchEbookSuccess(state, action) {
      state.ebookConfigState.loading = false;
      state.ebookConfigState.data = action.payload;
      state.ebookConfigState.error = null;
    },
    fetchEbookFailure(state, action) {
      (state.ebookConfigState.loading = false),
        (state.ebookConfigState.data = action.payload);
      state.ebookConfigState.error = null;
    },
    setEbook(state, action) {
      state.ebookConfigState.data = action.payload;
    },
    updateEbook(state, action) {
      const oldData = state.ebookConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.ebookConfigState.data = newData;
      } else {
        state.ebookConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditEbookStart(state) {
      state.ebookConfigState.loading = true;
      state.ebookConfigState.error = null;
    },
    addEditEbookSuccess(state) {
      state.ebookConfigState.loading = false;
      state.ebookConfigState.error = null;
    },
    addEditEbookFailure(state, action) {
      state.ebookConfigState.loading = false;
      state.ebookConfigState.error = action.payload;
    }
  }
});

export const {
  addEditEbookFailure,
  addEditEbookStart,
  addEditEbookSuccess,
  fetchEbookFailure,
  fetchEbookStart,
  fetchEbookSuccess,
  setEbook,
  updateEbook
} = ebookSlice.actions;

export default ebookSlice.reducer;
