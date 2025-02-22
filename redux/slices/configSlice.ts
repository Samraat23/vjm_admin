import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { fetchApi } from '@/services/utlis/fetchApi';
import cloneDeep from 'lodash/cloneDeep';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
// Define the type for the Wisdom Config Page schema
export type IWisdomConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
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
    bannerStatus?: boolean;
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
export type IPrayerConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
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
export type IDetailsConfigPage = {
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
export type ICategoryConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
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
export type IWisdomPodcastConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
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
  wisdomPageConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWisdomConfigPage | null>,
  wisdomPrayerConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPrayerConfigPage | null>,
  wisdomDetailsConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IDetailsConfigPage | null>,
  wisdomCategoryConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ICategoryConfigPage | null>,
  wisdomPodcastPageConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWisdomPodcastConfigPage | null>
};

export const addEditWisdomConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/wisdompage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        config: {
          wisdomPageConfigState: { data }
        }
      } = getState();

      dispatch(addEditWisdomConfigPageStart());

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

      let response = await fetchApi('/config/createorupdatewisdompage', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditWisdomConfigPageSuccess());
        dispatch(setWisdomConfigPage(null));
        dispatch(fetchWisdomConfigPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditWisdomConfigPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigpage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchWisdomConfigPageStart());
      const response = await fetchApi(`/config/getwisdompageconfig`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchWisdomConfigPageSuccess(response?.wisdomPageData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchWisdomConfigPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchWisdomConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWisdomConfigPrayer = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/wisdomprayer',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        config: {
          wisdomPrayerConfigState: { data }
        }
      } = getState();

      dispatch(addEditWisdomConfigPrayerStart());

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

      let response = await fetchApi('/config/createorupdatewisdomprayer', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditWisdomConfigPrayerSuccess());
        dispatch(setWisdomConfigPrayer(null));
        dispatch(fetchWisdomConfigPrayer(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditWisdomConfigPrayerSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomConfigPrayerFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomConfigPrayer = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigprayer',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchWisdomConfigPrayerStart());
      const response = await fetchApi(`/config/getwisdomprayerconfig`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchWisdomConfigPrayerSuccess(response?.wisdomPrayerData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchWisdomConfigPrayerFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchWisdomConfigPrayerFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWisdomConfigDetails = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/wisdomdetails',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        config: {
          wisdomDetailsConfigState: { data }
        }
      } = getState();

      dispatch(addEditWisdomConfigDetailsStart());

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

      let response = await fetchApi('/config/createorupdatewisdomdetails', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditWisdomConfigDetailsSuccess());
        dispatch(setWisdomConfigDetails(null));
        dispatch(fetchWisdomConfigDetails(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditWisdomConfigDetailsSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomConfigDetailsFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomConfigDetails = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigdetails',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchWisdomConfigDetailsStart());
      const response = await fetchApi(`/config/getwisdomdetailsconfig`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchWisdomConfigDetailsSuccess(response?.wisdomPageData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchWisdomConfigDetailsFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchWisdomConfigDetailsFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWisdomConfigCategory = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/wisdomcategory',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        config: {
          wisdomCategoryConfigState: { data }
        }
      } = getState();

      dispatch(addEditWisdomConfigCategoryStart());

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

      let response = await fetchApi('/config/createorupdatewisdomcategory', {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditWisdomConfigCategorySuccess());
        dispatch(setWisdomConfigCategory(null));
        dispatch(fetchWisdomConfigCategory(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditWisdomConfigCategorySuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomConfigCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomConfigCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdomconfigcategory',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchWisdomConfigCategoryStart());
      const response = await fetchApi(`/config/getwisdomcategoryconfig`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(
          fetchWisdomConfigCategorySuccess(response?.wisdomCategoryData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchWisdomConfigCategoryFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchWisdomConfigCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Wisdom Podcast Config Page
export const addEditWisdomPodcastConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'config/wisdompodcastconfigpage',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        config: {
          wisdomPodcastPageConfigState: { data }
        }
      } = getState();

      dispatch(addEditWisdomPodcastConfigPageStart());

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
        clonedData.web.web_images = updatedWebContent;
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedFields(
          clonedData.app.app_images || {}
        );
        console.log('The updatedAppContent Value is:', updatedWebContent);
        clonedData.app.app_images = updatedAppContent;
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
        '/config/createorupdatewisdompodcastconfig',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditWisdomPodcastConfigPageSuccess());
        dispatch(setWisdomPodcastConfigPage(null));
        dispatch(fetchWisdomPodcastConfigPage(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditWisdomPodcastConfigPageSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomPodcastConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomPodcastConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/wisdompodastconfigpage',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchWisdomPodcastConfigPageStart());
      const response = await fetchApi(`/config/getwisdompodcastconfig`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchWisdomPodcastConfigPageSuccess(response?.wisdomPodcastPageData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchWisdomPodcastConfigPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchWisdomPodcastConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    fetchWisdomConfigPageStart(state) {
      state.wisdomPageConfigState.loading = true;
      state.wisdomPageConfigState.error = null;
    },
    fetchWisdomConfigPageSuccess(state, action) {
      state.wisdomPageConfigState.loading = false;
      state.wisdomPageConfigState.data = action.payload;
      state.wisdomPageConfigState.error = null;
    },
    fetchWisdomConfigPageFailure(state, action) {
      state.wisdomPageConfigState.loading = false;
      state.wisdomPageConfigState.error = action.payload;
    },
    setWisdomConfigPage(state, action) {
      state.wisdomPageConfigState.data = action.payload;
    },
    updateWisdomConfigPage(state, action) {
      const oldData = state.wisdomPageConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.wisdomPageConfigState.data = newData;
      } else {
        state.wisdomPageConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditWisdomConfigPageStart(state) {
      state.wisdomPageConfigState.loading = true;
      state.wisdomPageConfigState.error = null;
    },
    addEditWisdomConfigPageSuccess(state) {
      state.wisdomPageConfigState.loading = false;
      state.wisdomPageConfigState.error = null;
    },
    addEditWisdomConfigPageFailure(state, action) {
      state.wisdomPageConfigState.loading = false;
      state.wisdomPageConfigState.error = action.payload;
    },

    fetchWisdomConfigPrayerStart(state) {
      state.wisdomPrayerConfigState.loading = true;
      state.wisdomPrayerConfigState.error = null;
    },
    fetchWisdomConfigPrayerSuccess(state, action) {
      state.wisdomPrayerConfigState.loading = false;
      state.wisdomPrayerConfigState.data = action.payload;
      state.wisdomPrayerConfigState.error = null;
    },
    fetchWisdomConfigPrayerFailure(state, action) {
      state.wisdomPrayerConfigState.loading = false;
      state.wisdomPrayerConfigState.error = action.payload;
    },
    setWisdomConfigPrayer(state, action) {
      state.wisdomPrayerConfigState.data = action.payload;
    },
    updateWisdomConfigPrayer(state, action) {
      const oldData = state.wisdomPrayerConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.wisdomPrayerConfigState.data = newData;
      } else {
        state.wisdomPrayerConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditWisdomConfigPrayerStart(state) {
      state.wisdomPrayerConfigState.loading = true;
      state.wisdomPrayerConfigState.error = null;
    },
    addEditWisdomConfigPrayerSuccess(state) {
      state.wisdomPrayerConfigState.loading = false;
      state.wisdomPrayerConfigState.error = null;
    },
    addEditWisdomConfigPrayerFailure(state, action) {
      state.wisdomPrayerConfigState.loading = false;
      state.wisdomPrayerConfigState.error = action.payload;
    },

    fetchWisdomConfigDetailsStart(state) {
      state.wisdomDetailsConfigState.loading = true;
      state.wisdomDetailsConfigState.error = null;
    },
    fetchWisdomConfigDetailsSuccess(state, action) {
      state.wisdomDetailsConfigState.loading = false;
      state.wisdomDetailsConfigState.data = action.payload;
      state.wisdomDetailsConfigState.error = null;
    },
    fetchWisdomConfigDetailsFailure(state, action) {
      state.wisdomDetailsConfigState.loading = false;
      state.wisdomDetailsConfigState.error = action.payload;
    },
    setWisdomConfigDetails(state, action) {
      state.wisdomDetailsConfigState.data = action.payload;
    },
    updateWisdomConfigDetails(state, action) {
      const oldData = state.wisdomDetailsConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.wisdomDetailsConfigState.data = newData;
      } else {
        state.wisdomDetailsConfigState.data = { ...oldData, ...action.payload };
      }
    },
    addEditWisdomConfigDetailsStart(state) {
      state.wisdomDetailsConfigState.loading = true;
      state.wisdomDetailsConfigState.error = null;
    },
    addEditWisdomConfigDetailsSuccess(state) {
      state.wisdomDetailsConfigState.loading = false;
      state.wisdomDetailsConfigState.error = null;
    },
    addEditWisdomConfigDetailsFailure(state, action) {
      state.wisdomDetailsConfigState.loading = false;
      state.wisdomDetailsConfigState.error = action.payload;
    },

    fetchWisdomConfigCategoryStart(state) {
      state.wisdomCategoryConfigState.loading = true;
      state.wisdomCategoryConfigState.error = null;
    },
    fetchWisdomConfigCategorySuccess(state, action) {
      state.wisdomCategoryConfigState.loading = false;
      state.wisdomCategoryConfigState.data = action.payload;
      state.wisdomCategoryConfigState.error = null;
    },
    fetchWisdomConfigCategoryFailure(state, action) {
      state.wisdomCategoryConfigState.loading = false;
      state.wisdomCategoryConfigState.error = action.payload;
    },
    setWisdomConfigCategory(state, action) {
      state.wisdomCategoryConfigState.data = action.payload;
    },
    updateWisdomConfigCategory(state, action) {
      const oldData = state.wisdomCategoryConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.wisdomCategoryConfigState.data = newData;
      } else {
        state.wisdomCategoryConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditWisdomConfigCategoryStart(state) {
      state.wisdomCategoryConfigState.loading = true;
      state.wisdomCategoryConfigState.error = null;
    },
    addEditWisdomConfigCategorySuccess(state) {
      state.wisdomCategoryConfigState.loading = false;
      state.wisdomCategoryConfigState.error = null;
    },
    addEditWisdomConfigCategoryFailure(state, action) {
      state.wisdomCategoryConfigState.loading = false;
      state.wisdomCategoryConfigState.error = action.payload;
    },

    // Wisdom Podcast Page
    fetchWisdomPodcastConfigPageStart(state) {
      state.wisdomPodcastPageConfigState.loading = true;
      state.wisdomPodcastPageConfigState.error = null;
    },
    fetchWisdomPodcastConfigPageSuccess(state, action) {
      state.wisdomPodcastPageConfigState.loading = false;
      state.wisdomPodcastPageConfigState.data = action.payload;
      state.wisdomPodcastPageConfigState.error = null;
    },
    fetchWisdomPodcastConfigPageFailure(state, action) {
      state.wisdomPodcastPageConfigState.loading = false;
      state.wisdomPodcastPageConfigState.error = action.payload;
    },
    setWisdomPodcastConfigPage(state, action) {
      state.wisdomPodcastPageConfigState.data = action.payload;
    },
    updateWisdomPodcastConfigPage(state, action) {
      const oldData = state.wisdomPodcastPageConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.wisdomPodcastPageConfigState.data = newData;
      } else {
        state.wisdomPodcastPageConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditWisdomPodcastConfigPageStart(state) {
      state.wisdomPodcastPageConfigState.loading = true;
      state.wisdomPodcastPageConfigState.error = null;
    },
    addEditWisdomPodcastConfigPageSuccess(state) {
      state.wisdomPodcastPageConfigState.loading = false;
      state.wisdomPodcastPageConfigState.error = null;
    },
    addEditWisdomPodcastConfigPageFailure(state, action) {
      state.wisdomPodcastPageConfigState.loading = false;
      state.wisdomPodcastPageConfigState.error = action.payload;
    }
  }
});

export const {
  addEditWisdomConfigPageStart,
  addEditWisdomConfigPageSuccess,
  addEditWisdomConfigPageFailure,
  addEditWisdomConfigPrayerFailure,
  addEditWisdomConfigPrayerStart,
  addEditWisdomConfigPrayerSuccess,
  addEditWisdomConfigDetailsStart,
  addEditWisdomConfigDetailsSuccess,
  addEditWisdomConfigDetailsFailure,
  addEditWisdomConfigCategoryStart,
  addEditWisdomConfigCategorySuccess,
  addEditWisdomConfigCategoryFailure,
  addEditWisdomPodcastConfigPageStart,
  addEditWisdomPodcastConfigPageSuccess,
  addEditWisdomPodcastConfigPageFailure,
  fetchWisdomConfigPageStart,
  fetchWisdomConfigPageSuccess,
  fetchWisdomConfigPageFailure,
  fetchWisdomConfigCategoryStart,
  fetchWisdomConfigCategorySuccess,
  fetchWisdomConfigCategoryFailure,
  fetchWisdomConfigDetailsStart,
  fetchWisdomConfigDetailsSuccess,
  fetchWisdomConfigDetailsFailure,
  fetchWisdomConfigPrayerFailure,
  fetchWisdomConfigPrayerStart,
  fetchWisdomConfigPrayerSuccess,
  fetchWisdomPodcastConfigPageStart,
  fetchWisdomPodcastConfigPageSuccess,
  fetchWisdomPodcastConfigPageFailure,
  setWisdomConfigPage,
  setWisdomConfigPrayer,
  setWisdomConfigDetails,
  setWisdomConfigCategory,
  setWisdomPodcastConfigPage,
  updateWisdomConfigPage,
  updateWisdomConfigPrayer,
  updateWisdomConfigDetails,
  updateWisdomConfigCategory,
  updateWisdomPodcastConfigPage
} = configSlice.actions;

export default configSlice.reducer;
