import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

// Main Config Page Type
export type IMainConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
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

// List Config Page Type
export type IListConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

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

// Initial State Type
type ConfigState = {
  mainPageConfigState: BaseState<IMainConfigPage | null>;
  listPageConfigState: BaseState<IListConfigPage | null>;
};

// Initial State
const initialState: ConfigState = {
  mainPageConfigState: {
    data: null,
    loading: null,
    error: null
  },
  listPageConfigState: {
    data: null,
    loading: null,
    error: null
  }
};

// Main Config Page Add/Edit Thunk
export const addEditMainConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('config/mainpage', async (_, { dispatch, rejectWithValue, getState }) => {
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
      updatedWebContent = await processNestedAWSFields(
        clonedData.web.web_images || {}
      );
      clonedData.web.web_images = updatedWebContent;
    }

    const formData = new FormData();
    const reqData: any = {
      metaTitle: clonedData.metaTitle,
      metaDescription: clonedData.metaDescription,
      metaKeyword: clonedData.metaKeyword,
      customCode: clonedData.customCode,
      seoImage: clonedData.seoImage,
      web: clonedData.web ? JSON.stringify(clonedData.web) : undefined
    };

    Object.entries(reqData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as string | Blob);
      }
    });

    let response = await fetchApi('/pooja-config/main/create', {
      method: 'POST',
      body: formData
    });

    if (response?.success) {
      dispatch(addEditMainConfigPageSuccess());
      dispatch(setMainConfigPage(null));
      dispatch(fetchMainConfigPage(null));
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMainConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditMainConfigPageFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

// List Config Page Add/Edit Thunk
export const addEditListConfigPage = createAsyncThunk<
  any,
  null,
  { state: RootState }
>('config/listpage', async (_, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      poojaConfig: {
        listPageConfigState: { data }
      }
    } = getState();

    dispatch(addEditListConfigPageStart());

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
      clonedData.web.web_images = updatedWebContent;
    }

    let updatedAppContent = {};
    if (clonedData.app?.app_images) {
      updatedAppContent = await processNestedAWSFields(
        clonedData.app.app_images || {}
      );
      clonedData.app.app_images = updatedAppContent;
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

    let response = await fetchApi('/pooja-config/list/create', {
      method: 'POST',
      body: formData
    });

    if (response?.success) {
      dispatch(addEditListConfigPageSuccess());
      dispatch(setListConfigPage(null));
      dispatch(fetchListConfigPage(null));
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditListConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditListConfigPageFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

// Fetch Main Config Page Thunk
export const fetchMainConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('main/mainconfigpage', async (_, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchMainConfigPageStart());
    const response = await fetchApi(`/pooja-config/main/get`, {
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
});

// Fetch List Config Page Thunk
export const fetchListConfigPage = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('list/listconfigpage', async (_, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchListConfigPageStart());
    const response = await fetchApi(`/pooja-config/list/get`, {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchListConfigPageSuccess(response?.listPageData));
      return response;
    } else {
      let errorMsg = response?.data?.message || 'Something Went Wrong';
      dispatch(fetchListConfigPageFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    let errorMsg = error?.message || 'Something Went Wrong';
    dispatch(fetchListConfigPageFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

// Create Config Slice
const configSlice = createSlice({
  name: 'config',
  initialState,
  reducers: {
    // Main Config Page Reducers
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
    },

    // List Config Page Reducers
    fetchListConfigPageStart(state) {
      state.listPageConfigState.loading = true;
      state.listPageConfigState.error = null;
    },
    fetchListConfigPageSuccess(state, action) {
      state.listPageConfigState.loading = false;
      state.listPageConfigState.data = action.payload;
      state.listPageConfigState.error = null;
    },
    fetchListConfigPageFailure(state, action) {
      state.listPageConfigState.loading = false;
      state.listPageConfigState.error = action.payload;
    },
    setListConfigPage(state, action) {
      state.listPageConfigState.data = action.payload;
    },
    updateListConfigPage(state, action) {
      const oldData = state.listPageConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.listPageConfigState.data = newData;
      } else {
        state.listPageConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditListConfigPageStart(state) {
      state.listPageConfigState.loading = true;
      state.listPageConfigState.error = null;
    },
    addEditListConfigPageSuccess(state) {
      state.listPageConfigState.loading = false;
      state.listPageConfigState.error = null;
    },
    addEditListConfigPageFailure(state, action) {
      state.listPageConfigState.loading = false;
      state.listPageConfigState.error = action.payload;
    }
  }
});

// Export Actions
export const {
  // Main Config Page Actions
  addEditMainConfigPageFailure,
  addEditMainConfigPageStart,
  addEditMainConfigPageSuccess,
  fetchMainConfigPageFailure,
  fetchMainConfigPageStart,
  fetchMainConfigPageSuccess,
  setMainConfigPage,
  updateMainConfigPage,

  // List Config Page Actions
  addEditListConfigPageFailure,
  addEditListConfigPageStart,
  addEditListConfigPageSuccess,
  fetchListConfigPageFailure,
  fetchListConfigPageStart,
  fetchListConfigPageSuccess,
  setListConfigPage,
  updateListConfigPage
} = configSlice.actions;

export default configSlice.reducer;
