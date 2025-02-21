import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IFeaturedStoriesConfigPage = {
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;

  web?: {
    web_images: {
      desk_banner_image?: string;
      mob_banner_image?: string;
      advertisement_image?: string;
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
    advertisement_link?: string;
    advertisement_status?: boolean;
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
  };
};

const initialState = {
  featuredStoriesConfigState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IFeaturedStoriesConfigPage | null>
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
      if (clonedData.web?.web_images) {
        updatedWebContent = await processNestedFields(
          clonedData.web.web_images || {}
        );
        clonedData.web.web_images = updatedWebContent; // Update cloned data
      }

      let updatedAppContent = {};
      if (clonedData.app?.app_images) {
        updatedAppContent = await processNestedFields(
          clonedData.app.app_images || {}
        );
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

      let response = await fetchApi(
        '/news/featuredstories/config/createorupdate',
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

      const response = await fetchApi(`/news/featuredstories/config/get`, {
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
  updateFeaturedStories
} = newsConfigSlice.actions;

export default newsConfigSlice.reducer;
