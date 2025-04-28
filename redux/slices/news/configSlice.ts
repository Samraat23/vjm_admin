import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IFeaturedStoriesConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    webImages: {
      deskBannerImage?: string;
      mobBannerImage?: string;
      advertisementImage?: string;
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
      fullDescription: {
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
      fullDescription: {
        en: string;
        hi: string;
      };
    };
    advertisementLink?: string;
    advertisementStatus?: boolean;
  };
  app?: {
    appImages: {
      appBannerImage?: string;
      appThumbnailImage?: string;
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

export type IPressReleaseConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    webImages: {
      deskBannerImage?: string;
      mobBannerImage?: string;
      advertisementImage?: string;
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
      fullDescription: {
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
      fullDescription: {
        en: string;
        hi: string;
      };
    };
    advertisementLink?: string;
    advertisementStatus?: boolean;
  };
  app?: {
    appImages: {
      appBannerImage?: string;
      appThumbnailImage?: string;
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

export type IMediaConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    webImages: {
      deskBannerImage?: string;
      mobBannerImage?: string;
      advertisementImage?: string;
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
      fullDescription: {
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
      fullDescription: {
        en: string;
        hi: string;
      };
    };
    advertisementLink?: string;
    advertisementStatus?: boolean;
  };
  app?: {
    appImages: {
      appBannerImage?: string;
      appThumbnailImage?: string;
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

export type ICollaborativeProgramConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    webImages: {
      deskBannerImage?: string;
      mobBannerImage?: string;
      advertisementImage?: string;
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
      fullDescription: {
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
      fullDescription: {
        en: string;
        hi: string;
      };
    };
    advertisementLink?: string;
    advertisementStatus?: boolean;
  };
  app?: {
    appImages: {
      appBannerImage?: string;
      appThumbnailImage?: string;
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

export type IInterviewConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;

  web?: {
    webImages: {
      deskBannerImage?: string;
      mobBannerImage?: string;
      advertisementImage?: string;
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
      fullDescription: {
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
      fullDescription: {
        en: string;
        hi: string;
      };
    };
    advertisementLink?: string;
    advertisementStatus?: boolean;
  };
  app?: {
    appImages: {
      appBannerImage?: string;
      appThumbnailImage?: string;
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
  featuredStoriesConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IFeaturedStoriesConfigPage | null>,
  pressReleaseConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPressReleaseConfigPage | null>
  // MediaConfigState: {
  //   data: null,
  //   loading: null,
  //   error: null
  // } as BaseState<IMediaConfigPage | null>,
  // CollaborativeProgramConfigState: {
  //   data: null,
  //   loading: null,
  //   error: null
  // } as BaseState<ICollaborativeProgramConfigPage | null>,
  // InterviewConfigState: {
  //   data: null,
  //   loading: null,
  //   error: null
  // } as BaseState<IInterviewConfigPage | null>,
};

export const addEditFeaturedStoriesConfig = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'news/featuredstories',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        newsconfig: {
          featuredStoriesConfigState: { data }
        }
      } = getState();
      dispatch(addEditFeaturedStoriesStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.webImages) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.webImages || {}
        );
        clonedData.web.webImages = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.appImages) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.appImages || {}
        );
        clonedData.app.appImages = updatedAppContent; // Update cloned data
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
        '/news/featured-stories/config/create-or-update',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditFeaturedStoriesSuccess());
        dispatch(setFeaturedStories(null));
        dispatch(fetchFeaturedStories(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditFeaturedStoriesSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditFeaturedStoriesFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchFeaturedStories = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/featuredstoriesconfig',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchFeaturedStoriesStart());

      const response = await fetchApi(`/news/featured-stories/config/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchFeaturedStoriesSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchFeaturedStoriesFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchFeaturedStoriesFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPressReleaseConfig = createAsyncThunk<
  any,
  null,
  { state: RootState }
>(
  'news/pressrelease',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        newsconfig: {
          pressReleaseConfigState: { data }
        }
      } = getState();

      dispatch(addEditPressReleaseStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      let updatedWebContent = {};
      if (clonedData.web?.webImages) {
        updatedWebContent = await processNestedAWSFields(
          clonedData.web.webImages || {}
        );
        clonedData.web.webImages = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.appImages) {
        updatedAppContent = await processNestedAWSFields(
          clonedData.app.appImages || {}
        );
        clonedData.app.appImages = updatedAppContent; // Update cloned data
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
        '/news/press-release/config/create-or-update',
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditPressReleaseSuccess());
        dispatch(setPressRelease(null));
        dispatch(fetchPressRelease(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditPressReleaseSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPressReleaseFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPressRelease = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/pressreleaseconfig',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchPressReleaseStart());

      const response = await fetchApi(`/news/press-release/config/get`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchPressReleaseSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchPressReleaseFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchPressReleaseFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const newsConfigSlice = createSlice({
  name: 'newsConfig',
  initialState,
  reducers: {
    fetchFeaturedStoriesStart(state) {
      (state.featuredStoriesConfigState.loading = true),
        (state.featuredStoriesConfigState.loading = null);
    },
    fetchFeaturedStoriesSuccess(state, action) {
      state.featuredStoriesConfigState.loading = false;
      state.featuredStoriesConfigState.data = action.payload;
      state.featuredStoriesConfigState.error = null;
    },
    fetchFeaturedStoriesFailure(state, action) {
      (state.featuredStoriesConfigState.loading = false),
        (state.featuredStoriesConfigState.data = action.payload);
      state.featuredStoriesConfigState.error = null;
    },
    setFeaturedStories(state, action) {
      state.featuredStoriesConfigState.data = action.payload;
    },
    updateFeaturedStories(state, action) {
      const oldData = state.featuredStoriesConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.featuredStoriesConfigState.data = newData;
      } else {
        state.featuredStoriesConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditFeaturedStoriesStart(state) {
      state.featuredStoriesConfigState.loading = true;
      state.featuredStoriesConfigState.error = null;
    },
    addEditFeaturedStoriesSuccess(state) {
      state.featuredStoriesConfigState.loading = false;
      state.featuredStoriesConfigState.error = null;
    },
    addEditFeaturedStoriesFailure(state, action) {
      state.featuredStoriesConfigState.loading = false;
      state.featuredStoriesConfigState.error = action.payload;
    },

    fetchPressReleaseStart(state) {
      (state.pressReleaseConfigState.loading = true),
        (state.pressReleaseConfigState.loading = null);
    },
    fetchPressReleaseSuccess(state, action) {
      state.pressReleaseConfigState.loading = false;
      state.pressReleaseConfigState.data = action.payload;
      state.pressReleaseConfigState.error = null;
    },
    fetchPressReleaseFailure(state, action) {
      (state.pressReleaseConfigState.loading = false),
        (state.pressReleaseConfigState.data = action.payload);
      state.pressReleaseConfigState.error = null;
    },
    setPressRelease(state, action) {
      state.pressReleaseConfigState.data = action.payload;
    },
    updatePressRelease(state, action) {
      const oldData = state.pressReleaseConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.pressReleaseConfigState.data = newData;
      } else {
        state.pressReleaseConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditPressReleaseStart(state) {
      state.pressReleaseConfigState.loading = true;
      state.pressReleaseConfigState.error = null;
    },
    addEditPressReleaseSuccess(state) {
      state.pressReleaseConfigState.loading = false;
      state.pressReleaseConfigState.error = null;
    },
    addEditPressReleaseFailure(state, action) {
      state.pressReleaseConfigState.loading = false;
      state.pressReleaseConfigState.error = action.payload;
    }
  }
});

export const {
  addEditFeaturedStoriesFailure,
  addEditFeaturedStoriesStart,
  addEditFeaturedStoriesSuccess,
  fetchFeaturedStoriesFailure,
  fetchFeaturedStoriesStart,
  fetchFeaturedStoriesSuccess,
  setFeaturedStories,
  updateFeaturedStories,

  addEditPressReleaseFailure,
  addEditPressReleaseStart,
  addEditPressReleaseSuccess,
  fetchPressReleaseFailure,
  fetchPressReleaseStart,
  fetchPressReleaseSuccess,
  setPressRelease,
  updatePressRelease
} = newsConfigSlice.actions;

export default newsConfigSlice.reducer;
