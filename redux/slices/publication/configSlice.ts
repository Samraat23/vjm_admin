import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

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

export type ISpiritualConfigPage = {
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
  spiritualConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISpiritualConfigPage | null>,

  ebookConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEbookConfigPage | null>,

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
        publicationconfig: {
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

export const addEditPublicationConfigSpiritual = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'publication/spiritual',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationconfig: {
          spiritualConfigState: { data }
        }
      } = getState();

      dispatch(addEditSpiritualStart());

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
        '/publication/spiritual/createorupdatepublictionspiritual',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditSpiritualSuccess());
        dispatch(setSpiritual(null));
        dispatch(fetchSpiritual(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditSpiritualSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSpiritualFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpiritual = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigprayer',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSpiritualStart());

      const response = await fetchApi(
        `/publication/spiritual/getpublictionspiritualconfig`,
        { method: 'GET' }
      );

      console.log('e book response get api', response);
      if (response?.success) {
        dispatch(fetchSpiritualSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSpiritualFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSpiritualFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPublicationConfigEbook = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'publication/ebook',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationconfig: {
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

const publicationConfigSlice = createSlice({
  name: 'publicationConfig',
  initialState,
  reducers: {
    fetchSpiritualStart(state) {
      (state.spiritualConfigState.loading = true),
        (state.spiritualConfigState.loading = null);
    },
    fetchSpiritualSuccess(state, action) {
      state.spiritualConfigState.loading = false;
      state.spiritualConfigState.data = action.payload;
      state.spiritualConfigState.error = null;
    },
    fetchSpiritualFailure(state, action) {
      (state.spiritualConfigState.loading = false),
        (state.spiritualConfigState.data = action.payload);
      state.spiritualConfigState.error = null;
    },
    setSpiritual(state, action) {
      state.spiritualConfigState.data = action.payload;
    },
    updateSpiritual(state, action) {
      const oldData = state.spiritualConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.spiritualConfigState.data = newData;
      } else {
        state.spiritualConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditSpiritualStart(state) {
      state.spiritualConfigState.loading = true;
      state.spiritualConfigState.error = null;
    },
    addEditSpiritualSuccess(state) {
      state.spiritualConfigState.loading = false;
      state.spiritualConfigState.error = null;
    },
    addEditSpiritualFailure(state, action) {
      state.spiritualConfigState.loading = false;
      state.spiritualConfigState.error = action.payload;
    },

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
    },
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
  addEditSpiritualFailure,
  addEditSpiritualStart,
  addEditSpiritualSuccess,
  fetchSpiritualFailure,
  fetchSpiritualStart,
  fetchSpiritualSuccess,
  setSpiritual,
  updateSpiritual,

  addEditEbookFailure,
  addEditEbookStart,
  addEditEbookSuccess,
  fetchEbookFailure,
  fetchEbookStart,
  fetchEbookSuccess,
  setEbook,
  updateEbook,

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
