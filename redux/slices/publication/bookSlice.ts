import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';

import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { RootState } from '@/redux/store';

export type IWisdom = BaseModel & {
  title?: string;
  shortDescription?: string;
  slug?: string;
  tags?: ITag[];
  categories?: IWisdomCategory[];
  prefered_language?: 'hi' | 'en';
  content_type?: 'general' | 'prayer' | 'quotes' | 'jaago';
  general_prayer_content_type?: {
    article: boolean;
    audio: boolean;
    video: boolean;
  };
  prefered_content_type?: 'article' | 'audio' | 'video';
  google_speech?: boolean;
  general_prayer_content?: {
    article?: {
      banner_image?: string;
      thumbnail_image?: string;
      article_content?: string;
    };
    video?: {
      banner_image?: string;
      thumbnail_image?: string;
      video_link?: string;
    };
    audio?: {
      banner_image?: string;
      thumbnail_image?: string;
      audiofile?: string;
    };
  };
  jaago_content?: {
    banner_image?: string;
    thumbnail_image?: string;
    jaago_link?: string;
  };
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  sequence?: number;
  banner_image?: string;
  logo_image?: string;
  thumbnail_image?: string;
  web?: {
    general_prayer?: {
      title: {
        en?: string;
        hi?: string;
      };
      description?: {
        en?: string;
        hi?: string;
      };
      shortDescription?: {
        en?: string;
        hi?: string;
      };
    };
    quotes?: {
      by?: {
        en?: string;
        hi?: string;
      };
      quote?: {
        en?: string;
        hi?: string;
      };
    };
    jaago?: {
      title?: {
        en?: string;
        hi?: string;
      };
      shortDescription?: {
        en?: string;
        hi?: string;
      };
    };
    active?: boolean;
  };
  app?: {
    general_prayer?: {
      title: {
        en?: string;
        hi?: string;
      };
      description?: {
        en?: string;
        hi?: string;
      };
      shortDescription?: {
        en?: string;
        hi?: string;
      };
    };
    quotes?: {
      by?: {
        en?: string;
        hi?: string;
      };
      quote?: {
        en?: string;
        hi?: string;
      };
    };
    jaago?: {
      title?: {
        en?: string;
        hi?: string;
      };
      shortDescription?: {
        en?: string;
        hi?: string;
      };
    };
    active?: boolean;
  };
};

const initialState = {
  wisdomList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IWisdom[]>,
  singleWisdomListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWisdom | null>
};

// Wisdom List Section
export const addEditWisdomList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/addList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        wisdom: {
          singleWisdomListState: { data }
        }
      } = getState();

      dispatch(addEditWisdomListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Process nested fields for general_prayer_content and jaago_content
      let updatedGeneralPrayerContent = {};
      if (data.general_prayer_content) {
        updatedGeneralPrayerContent = await processNestedFields(
          data.general_prayer_content || {}
        );
      }
      let updatedJaagoContent = {};
      if (data.jaago_content) {
        updatedJaagoContent = await processNestedFields(
          data.jaago_content || {}
        );
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        shortDescription: data.shortDescription,
        slug: data.slug,
        tags: data.tags ? data.tags?.map((tag) => tag?._id).join(',') : [],
        categories: data.tags
          ? data.categories?.map((cat) => cat?._id).join(',')
          : [],
        prefered_language: data.prefered_language,
        content_type: data.content_type,
        general_prayer_content_type: data.general_prayer_content_type
          ? JSON.stringify(data.general_prayer_content_type)
          : undefined,
        prefered_content_type: data.prefered_content_type,
        google_speech: data.google_speech,
        general_prayer_content: updatedGeneralPrayerContent
          ? JSON.stringify(updatedGeneralPrayerContent)
          : undefined,
        jaago_content: updatedJaagoContent
          ? JSON.stringify(updatedJaagoContent)
          : undefined,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        // logo_image: data.logo_image,
        sequence: data.sequence,
        banner_image: data.banner_image,
        active: data.active,
        thumbnail_image: data.thumbnail_image
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/wisdom/list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/wisdom/list/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditWisdomListSuccess());
        dispatch(fetchWisdomList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditWisdomListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'wisdom/fetchWisdomList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchWisdomListStart());
      const response = await fetchApi(
        `/wisdom/list/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchWisdomListSuccess({
              data: response.wisdomList,
              totalCount: response.totalWisdomList
            })
          );
        } else {
          dispatch(fetchWisdomCategoryLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchWisdomListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleWisdomList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getSingleWisdomList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomCategoryStart());
      const response = await fetchApi(`/wisdom/list/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleWisdomListSuccess(response.listData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const wisdomSlice = createSlice({
  name: 'wisdom',
  initialState,
  reducers: {
    setWisdomListData(state, action) {
      state.singleWisdomListState.data = action.payload;
    },
    updateWisdomListData(state, action) {
      const oldData = state.singleWisdomListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleWisdomListState.data = newData;
      } else {
        state.singleWisdomListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditWisdomListStart(state) {
      state.singleWisdomListState.loading = true;
      state.singleWisdomListState.error = null;
    },
    addEditWisdomListSuccess(state) {
      state.singleWisdomListState.loading = false;
      state.singleWisdomListState.error = null;
    },
    addEditWisdomListFailure(state, action) {
      state.singleWisdomListState.loading = false;
      state.singleWisdomListState.error = action.payload;
    },
    fetchWisdomListStart(state) {
      state.wisdomList.loading = true;
      state.wisdomList.error = null;
    },
    fetchWisdomListSuccess(state, action) {
      state.wisdomList.loading = false;
      const { data, totalCount } = action.payload;
      state.wisdomList.data = data;
      state.wisdomList.pagination.totalCount = totalCount;
      state.wisdomList.error = null;
    },
    fetchWisdomListFailure(state, action) {
      state.wisdomList.loading = false;
      state.wisdomList.error = action.payload;
    },
    fetchSingleWisdomListStart(state) {
      state.singleWisdomListState.loading = true;
      state.singleWisdomListState.error = null;
    },
    fetchSingleWisdomListSuccess(state, action) {
      state.singleWisdomListState.loading = false;
      state.singleWisdomListState.data = action.payload;
      state.singleWisdomListState.error = null;
    },
    fetchSingleWisdomListFailure(state, action) {
      state.singleWisdomListState.loading = false;
      state.singleWisdomListState.error = action.payload;
    }
  }
});

export const {
  setWisdomListData,
  updateWisdomListData,
  addEditWisdomListStart,
  addEditWisdomListSuccess,
  addEditWisdomListFailure,
  fetchWisdomListStart,
  fetchWisdomListSuccess,
  fetchWisdomListFailure,
  fetchSingleWisdomListStart,
  fetchSingleWisdomListSuccess,
  fetchSingleWisdomListFailure
} = wisdomSlice.actions;
export default wisdomSlice.reducer;
