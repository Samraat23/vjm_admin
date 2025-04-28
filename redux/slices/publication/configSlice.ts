import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IPublicationConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      card1_image?: string;
      card2_image?: string;
      card3_image?: string;
      advertisement_image?: string;
      maharaj_ji_image?: string;
    };
    advertisement_link?: string;
    advertisement_status?: boolean;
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
    section1: {
      card1: {
        title: {
          en: string;
          hi: string;
        };
        shortDescription: {
          en: string;
          hi: string;
        };
      };
      card2: {
        title: {
          en: string;
          hi: string;
        };
        shortDescription: {
          en: string;
          hi: string;
        };
      };
      card3: {
        title: {
          en: string;
          hi: string;
        };
        shortDescription: {
          en: string;
          hi: string;
        };
      };
    };
    section2: {
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
      ourBookDescription: {
        en: string;
        hi: string;
      };
    };
    section3: {
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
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
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      thumbnail_image?: string;
      advertisement_image?: string;
    };
    advertisement_link?: string;
    advertisement_status?: boolean;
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
      otherDescription: {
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
      otherDescription: {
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
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      thumbnail_image?: string;
      advertisement_image?: string;
    };
    advertisement_link?: string;
    advertisement_status?: boolean;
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
      otherDescription: {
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
      otherDescription: {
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

export type IJeevanSanchetnaConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      thumbnail_image?: string;
      advertisement_image?: string;
    };
    advertisement_link?: string;
    advertisement_status?: boolean;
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

export type INewsLatterConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      thumbnail_image?: string;
      advertisement_image?: string;
    };
    advertisement_link?: string;
    advertisement_status?: boolean;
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
  } as BaseState<IPublicationConfigPage | null>,

  jeevanSanchetnaConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IJeevanSanchetnaConfigPage | null>,

  newsLatterConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<INewsLatterConfigPage | null>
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
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.app_images || {}
        );
        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        customCode: clonedData.customCode,
        seoImage: clonedData.seoImage,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        '/publication-config-page/publication/create-or-update',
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
        `/publication-config-page/publication/get`,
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

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }
      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.app_images || {}
        );
        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        customCode: clonedData.customCode,
        seoImage: clonedData.seoImage,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        '/publication-config-page/spiritual/createorupdatepublictionspiritual',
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
        `/publication-config-page/spiritual/get`,
        { method: 'GET' }
      );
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

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.app_images || {}
        );
        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        customCode: clonedData.customCode,
        seoImage: clonedData.seoImage,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        '/publication-config-page/ebook/create-or-update',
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

      const response = await fetchApi(`/publication-config-page/ebook/get`, {
        method: 'GET'
      });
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

export const addEditPublicationConfigNewsLatter = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'publication/newsLatter',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationconfig: {
          newsLatterConfigState: { data }
        }
      } = getState();

      dispatch(addEditNewsLatterStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.web_images || {}
        );

        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.app_images || {}
        );

        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        customCode: clonedData.customCode,
        seoImage: clonedData.seoImage,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        '/publication-config-page/news-letter/create-or-update',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditNewsLatterSuccess());
        dispatch(setNewsLatter(null));
        dispatch(fetchNewsLatter(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditNewsLatterSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditNewsLatterFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchNewsLatter = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publication/newsLatter',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchNewsLatterStart());

      const response = await fetchApi(
        `/publication-config-page/news-letter/get`,
        { method: 'GET' }
      );

      if (response?.success) {
        dispatch(fetchNewsLatterSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchNewsLatterFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchNewsLatterFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPublicationConfigJeevanSanchetna = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'publication/jeevanSanchetna',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationconfig: {
          jeevanSanchetnaConfigState: { data }
        }
      } = getState();

      dispatch(addEditJeevanSanchetnaStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.app_images || {}
        );
        clonedData.app.app_images = updatedAppContent; // Update cloned data
      }

      const formData = new FormData();
      const reqData: any = {
        metaTitle: clonedData.metaTitle,
        metaDescription: clonedData.metaDescription,
        metaKeyword: clonedData.metaKeyword,
        customCode: clonedData.customCode,
        seoImage: clonedData.seoImage,
        web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
        app: clonedData.app ? JSON.stringify(clonedData.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        '/publication-config-page/jeevan-sanchetna/create-or-update',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditJeevanSanchetnaSuccess());
        dispatch(setJeevanSanchetna(null));
        dispatch(fetchJeevanSanchetna(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditJeevanSanchetnaSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditJeevanSanchetnaFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchJeevanSanchetna = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publication/jeevanSanchetna',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchJeevanSanchetnaStart());

      const response = await fetchApi(
        `/publication-config-page/jeevan-sanchetna/get`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchJeevanSanchetnaSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchJeevanSanchetnaFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchJeevanSanchetnaFailure(errorMsg));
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
    },

    fetchNewsLatterStart(state) {
      (state.newsLatterConfigState.loading = true),
        (state.newsLatterConfigState.loading = null);
    },
    fetchNewsLatterSuccess(state, action) {
      state.newsLatterConfigState.loading = false;
      state.newsLatterConfigState.data = action.payload;
      state.newsLatterConfigState.error = null;
    },
    fetchNewsLatterFailure(state, action) {
      (state.newsLatterConfigState.loading = false),
        (state.newsLatterConfigState.data = action.payload);
      state.newsLatterConfigState.error = null;
    },
    setNewsLatter(state, action) {
      state.newsLatterConfigState.data = action.payload;
    },
    updateNewsLatter(state, action) {
      const oldData = state.newsLatterConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.newsLatterConfigState.data = newData;
      } else {
        state.newsLatterConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditNewsLatterStart(state) {
      state.newsLatterConfigState.loading = true;
      state.newsLatterConfigState.error = null;
    },
    addEditNewsLatterSuccess(state) {
      state.newsLatterConfigState.loading = false;
      state.newsLatterConfigState.error = null;
    },
    addEditNewsLatterFailure(state, action) {
      state.newsLatterConfigState.loading = false;
      state.newsLatterConfigState.error = action.payload;
    },

    fetchJeevanSanchetnaStart(state) {
      (state.jeevanSanchetnaConfigState.loading = true),
        (state.jeevanSanchetnaConfigState.loading = null);
    },
    fetchJeevanSanchetnaSuccess(state, action) {
      state.jeevanSanchetnaConfigState.loading = false;
      state.jeevanSanchetnaConfigState.data = action.payload;
      state.jeevanSanchetnaConfigState.error = null;
    },
    fetchJeevanSanchetnaFailure(state, action) {
      (state.jeevanSanchetnaConfigState.loading = false),
        (state.jeevanSanchetnaConfigState.data = action.payload);
      state.jeevanSanchetnaConfigState.error = null;
    },
    setJeevanSanchetna(state, action) {
      state.jeevanSanchetnaConfigState.data = action.payload;
    },
    updateJeevanSanchetna(state, action) {
      const oldData = state.jeevanSanchetnaConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.jeevanSanchetnaConfigState.data = newData;
      } else {
        state.jeevanSanchetnaConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditJeevanSanchetnaStart(state) {
      state.jeevanSanchetnaConfigState.loading = true;
      state.jeevanSanchetnaConfigState.error = null;
    },
    addEditJeevanSanchetnaSuccess(state) {
      state.jeevanSanchetnaConfigState.loading = false;
      state.jeevanSanchetnaConfigState.error = null;
    },
    addEditJeevanSanchetnaFailure(state, action) {
      state.jeevanSanchetnaConfigState.loading = false;
      state.jeevanSanchetnaConfigState.error = action.payload;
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
  updatePublicationConfigPage,

  addEditJeevanSanchetnaFailure,
  addEditJeevanSanchetnaStart,
  addEditJeevanSanchetnaSuccess,
  fetchJeevanSanchetnaFailure,
  fetchJeevanSanchetnaStart,
  fetchJeevanSanchetnaSuccess,
  setJeevanSanchetna,
  updateJeevanSanchetna,

  addEditNewsLatterFailure,
  addEditNewsLatterStart,
  addEditNewsLatterSuccess,
  fetchNewsLatterFailure,
  fetchNewsLatterStart,
  fetchNewsLatterSuccess,
  setNewsLatter,
  updateNewsLatter
} = publicationConfigSlice.actions;

export default publicationConfigSlice.reducer;
