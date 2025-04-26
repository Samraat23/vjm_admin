import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { RootState } from '../store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { ITag } from './tagsSlice';
import {
  processNestedAWSFields,
  processNestedFields
} from '@/utils/UploadNestedFiles';

export type IWisdomCategory = BaseModel & {
  name?: string;
  slug?: string;
  active?: boolean;
  tags?: ITag[];
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  customCode?: string;
  seoImage?: string;
  sequence?: number;
  banner_image?: string;
  mob_banner_image?: string;
  logo_image?: string;
  thumbnail_image?: string;
  web?: {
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
    bottomDescription: {
      en?: string;
      hi?: string;
    };
    active?: boolean;
  };
  app?: {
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
    active?: boolean;
  };
};

export type IWisdom = BaseModel & {
  title?: string;
  shortDescription?: string;
  slug?: string;
  tags?: ITag[];
  categories?: IWisdomCategory[];
  createdAt?: Date;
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
  quotes_content?: 'text' | 'image';
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  customCode?: string;
  seoImage?: string;
  mob_banner_image?: string;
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
      text: {
        by?: {
          en?: string;
          hi?: string;
        };
        quote?: {
          en?: string;
          hi?: string;
        };
      };
      quote_image: {
        en: string;
        hi: string;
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
      text: {
        by?: {
          en?: string;
          hi?: string;
        };
        quote?: {
          en?: string;
          hi?: string;
        };
      };
      quote_image: {
        en: string;
        hi: string;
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

export type IWisdomPodcastAlbum = BaseModel & {
  title?: string;
  shortDescription?: string;
  active?: boolean;
  tags?: ITag[];
  categories?: IWisdomCategory[];
  slug?: string;
  prefered_language?: 'hi' | 'en';
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  customCode?: string;
  seoImage?: string;
  sequence?: number;
  desk_banner_image?: File[];
  mob_banner_image?: File[];
  thumbnail_image?: File[];
  trailer_thumbnail_image?: File[];
  trailer?: {
    title: {
      en: string;
      hi: string;
    };
    by: {
      en: string;
      hi: string;
    };
    shortDescription: {
      en: string;
      hi: string;
    };
    trailerDuration: {
      en: string;
      hi: string;
    };
    trailer_link?: string;
  };
  web?: {
    title: {
      en?: string;
      hi?: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    shortDescription: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
  app?: {
    title: {
      en?: string;
      hi?: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    shortDescription: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

export type IWisdomPodcastEpisode = BaseModel & {
  title?: string;
  shortDescription?: string;
  slug?: string;
  parentAlbum?: IWisdomPodcastAlbum;
  tags?: ITag[];
  categories?: IWisdomCategory[];
  prefered_language?: 'hi' | 'en';
  content_type?: {
    video: boolean;
    audio: boolean;
  };
  episodeContent?: {
    video?: {
      video_link?: string;
    };
    audio?: {
      audiofile?: string;
    };
  };
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  customCode?: string;
  seoImage?: string;
  mob_banner_image?: string;
  sequence?: number;
  banner_image?: string;
  episodeLogo_image?: string;
  thumbnail_image?: string;
  duration?: {
    en: string;
    hi: string;
  };
  web?: {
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
    active?: boolean;
  };
  app?: {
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
    active?: boolean;
  };
};

export type IYoutubeShorts = BaseModel & {
  _id?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  sequence?: string;
  active?: boolean;
  youtube_link?: string;
  thumbnail_image?: string;
};

const initialState = {
  wisdomCategoryList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IWisdomCategory[]>,
  singleWisdomCategoryState: {
    data: null,
    loading: null,
    addEditLoading: null,
    error: null
  } as BaseState<IWisdomCategory | null>,
  currentWisdomCategoryState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWisdomCategory | null>,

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
    addEditLoading: null,
    error: null
  } as BaseState<IWisdom | null>,

  wisdomPodcastAlbumList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IWisdomPodcastAlbum[]>,
  singleWisdomPodastAlbumState: {
    data: null,
    loading: null,
    addEditLoading: null,
    error: null
  } as BaseState<IWisdomPodcastAlbum | null>,

  wisdomPodcastEpisodeList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IWisdomPodcastEpisode[]>,
  singleWisdomPodcastEpisode: {
    data: null,
    loading: null,
    addEditLoading: null,
    error: null
  } as BaseState<IWisdomPodcastEpisode | null>,

  youtubeShortsList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IYoutubeShorts[]>,
  singleYoutubeShortsState: {
    data: null,
    addEditLoading: null,
    loading: null,
    error: null
  } as BaseState<IYoutubeShorts | null>
};

export const fetchYoutubeShortsList = createAsyncThunk<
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
  'youtubeShorts/fetchYoutubeShortsList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchYoutubeShortsListStart());

      const response = await fetchApi(
        `/wisdom/youtube-shorts/all?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchYoutubeShortsListSuccess({
              data: response.youtubeShortsList,
              totalCount: response.totalYoutubeShorts
            })
          );
        } else {
          dispatch(fetchYoutubeShortsLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchYoutubeShortsListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditYoutubeShorts = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'youtubeShorts/add',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        wisdom: {
          singleYoutubeShortsState: { data }
        }
      } = getState();

      dispatch(addEditYoutubeShortsStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        youtube_link: data?.youtube_link,
        sequence: data?.sequence,
        active: data?.active,
        thumbnail_image: data?.thumbnail_image
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/wisdom/youtube-shorts/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/wisdom/youtube-shorts/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditYoutubeShortsSuccess());
        dispatch(fetchYoutubeShortsList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditYoutubeShortsFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditYoutubeShortsFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleYoutubeShorts = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'youtubeShorts/getsingleyoutubeShorts',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleYoutubeShortsStart());
      const response = await fetchApi(
        `/wisdom/youtube-shorts/get/${entityId}`,
        {
          method: 'GET'
        }
      );

      if (response?.success) {
        dispatch(fetchSingleYoutubeShortsSuccess(response.youtubeShortsData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleYoutubeShortsFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleYoutubeShortsFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Wisdom Category Section
export const fetchWisdomCategoryList = createAsyncThunk<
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
  'wisdom/fetchWisdomCategoryList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchWisdomCategoryListStart());
      const response = await fetchApi(
        `/wisdom/category/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchWisdomCategoryListSuccess({
              data: response.wisdomCategoryList,
              totalCount: response.totalWisdomCategory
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
      dispatch(fetchWisdomCategoryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWisdomCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('wisdom/add', async (entityId, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      wisdom: {
        singleWisdomCategoryState: { data }
      }
    } = getState();

    dispatch(addEditWisdomCategoryStart());

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    const formData = new FormData();
    const reqData: any = {
      name: data.name,
      slug: data.slug,
      metaTitle: data.metaTitle,
      sequence: data.sequence,
      tags: data.tags ? data.tags?.map((tag) => tag?._id).join(',') : [],
      metaKeywords: data.metaKeywords,
      metaDescription: data.metaDescription,
      customCode: data.customCode,
      seoImage: data.seoImage,
      web: data.web ? JSON.stringify(data.web) : undefined,
      app: data.app ? JSON.stringify(data.app) : undefined,
      logo_image: data.logo_image,
      banner_image: data.banner_image,
      mob_banner_image: data.mob_banner_image,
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
      response = await fetchApi('/wisdom/category/create', {
        method: 'POST',
        body: formData
      });
    } else {
      response = await fetchApi(`/wisdom/category/update/${entityId}`, {
        method: 'PUT',
        body: formData
      });
    }

    if (response?.success) {
      dispatch(addEditWisdomCategorySuccess());
      dispatch(fetchWisdomCategoryList());
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditWisdomCategoryFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const fetchSingleWisdomCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglecategory',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomCategoryStart());
      const response = await fetchApi(`/wisdom/category/get/${entityId}`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(fetchSingleWisdomCategorySuccess(response.categoryData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomCategoryFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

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
        updatedGeneralPrayerContent = await processNestedAWSFields(
          data.general_prayer_content || {}
        );
      }
      let updatedJaagoContent = {};
      if (data.jaago_content) {
        updatedJaagoContent = await processNestedAWSFields(
          data.jaago_content || {}
        );
      }

      let updatedWebContent = {};
      if (data?.web) {
        updatedWebContent = await processNestedAWSFields(data?.web || {});
      }

      let updatedAppContent = {};
      if (data?.app) {
        updatedAppContent = await processNestedAWSFields(data?.app || {});
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        shortDescription: data.shortDescription,
        slug: data.slug,
        tags: data.tags ? data.tags?.map((tag) => tag?._id).join(',') : [],
        categories: data.categories
          ? data.categories?.map((cat) => cat?._id).join(',')
          : [],
        prefered_language: data.prefered_language,
        content_type: data.content_type,
        prefered_content_type: data.prefered_content_type,
        google_speech: data.google_speech,
        general_prayer_content_type: data.general_prayer_content_type
          ? JSON.stringify(data.general_prayer_content_type)
          : undefined,
        general_prayer_content: updatedGeneralPrayerContent
          ? JSON.stringify(updatedGeneralPrayerContent)
          : undefined,
        jaago_content: updatedJaagoContent
          ? JSON.stringify(updatedJaagoContent)
          : undefined,
        quotes_content: data.quotes_content,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        customCode: data.customCode,
        seoImage: data.seoImage,
        mob_banner_image: data.mob_banner_image,
        sequence: data.sequence,
        banner_image: data.banner_image,
        thumbnail_image: data.thumbnail_image,
        web: data.web ? JSON.stringify(updatedWebContent) : undefined,
        app: data.app ? JSON.stringify(updatedAppContent) : undefined,
        active: data.active,
        createdAt: data.createdAt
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

// Wisdom Podcast Album List

// Wisdom Podcast Album List Section
export const fetchWisdomPodcastAlbumList = createAsyncThunk<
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
  'wisdom/fetchWisdomPodcastAlbumList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchWisdomPodcastAlbumListStart());
      const response = await fetchApi(
        `/wisdom/podcast-album/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchWisdomPodcastAlbumListSuccess({
              data: response.wisdomPodcastAlbumList,
              totalCount: response.totalWisdomPodcastAlbum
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
      dispatch(fetchWisdomPodcastAlbumListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWisdomPodcastAlbumList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/addWisdomPodcastAlbum',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        wisdom: {
          singleWisdomPodastAlbumState: { data }
        }
      } = getState();

      dispatch(addEditWisdomPodcastAlbumStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        slug: data.slug,
        tags: data.tags ? data.tags?.map((tag) => tag._id).join(',') : [],
        categories: data.categories
          ? data.categories?.map((cat) => cat._id).join(',')
          : [],
        shortDescription: data.shortDescription,
        prefered_language: data.prefered_language,
        metaTitle: data.metaTitle,
        sequence: data.sequence,
        metaKeywords: data.metaKeywords,
        metaDescription: data.metaDescription,
        customCode: data.customCode,
        seoImage: data.seoImage,
        trailer: data.trailer ? JSON.stringify(data.trailer) : undefined,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        desk_banner_image: data.desk_banner_image,
        mob_banner_image: data.mob_banner_image,
        active: data.active,
        thumbnail_image: data.thumbnail_image,
        trailer_thumbnail_image: data.trailer_thumbnail_image
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/wisdom/podcast-album/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/wisdom/podcast-album/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditWisdomPodcastAlbumSuccess());
        dispatch(fetchWisdomPodcastAlbumList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditWisdomPodcastAlbumFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomPodcastAlbumFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleWisdomPodcastAlbum = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglePodcastAlbum',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomPodcastAlbumStart());
      const response = await fetchApi(`/wisdom/podcast-album/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleWisdomPodcastAlbumSuccess(response.wisdomPodcastAlbumData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomPodcastAlbumFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomPodcastAlbumFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// For Wisdom Podcast Episode Section
export const addEditWisdomPodcastEpisodeList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wisdom/podcastEpisdoeAddEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        wisdom: {
          singleWisdomPodcastEpisode: { data }
        }
      } = getState();

      dispatch(addEditWisdomPodcastEpisodeStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Process nested fields for Episode Content
      let updatedEpisodeContent = {};
      if (data.episodeContent) {
        updatedEpisodeContent = await processNestedAWSFields(
          data.episodeContent || {}
        );
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        shortDescription: data.shortDescription,
        slug: data.slug,
        tags: data.tags ? data.tags?.map((tag) => tag._id) : [],
        categories: data.categories
          ? data.categories?.map((cat) => cat._id)
          : [],
        parentAlbum: data.parentAlbum,
        sequence: data.sequence,
        prefered_language: data.prefered_language,
        content_type: data.content_type
          ? JSON.stringify(data.content_type)
          : undefined,
        episodeContent: updatedEpisodeContent
          ? JSON.stringify(updatedEpisodeContent)
          : undefined,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        customCode: data.customCode,
        seoImage: data.seoImage,
        mob_banner_image: data.mob_banner_image,
        duration: data.duration ? JSON.stringify(data.duration) : undefined,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        banner_image: data.banner_image,
        episodeLogo_image: data.episodeLogo_image,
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
        response = await fetchApi('/wisdom//podcast-album-episode/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/wisdom//podcast-album-episode/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditWisdomPodcastEpisodeSuccess());
        dispatch(fetchWisdomPodcastEpisodeList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditWisdomPodcastEpisodeFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWisdomPodcastEpisodeFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchWisdomPodcastEpisodeList = createAsyncThunk<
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
  'wisdom/fetchWisdomPodcastEpisodeList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchWisdomPodcastEpisodeListStart());
      const response = await fetchApi(
        `/wisdom//podcast-album-episode/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchWisdomPodcastEpisodeListSuccess({
              data: response.wisdomPodcastEpisodeList,
              totalCount: response.totalWisdomPodcastEpisode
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
      dispatch(fetchWisdomPodcastEpisodeListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleWisdomPodcastEpisodeList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getSingleWisdomPodcastEpisode',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomPodcastEpisodeStart());
      const response = await fetchApi(
        `/wisdom//podcast-album-episode/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSingleWisdomPodcastEpisodeSuccess(response.listData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomPodcastEpisodeFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomPodcastEpisodeFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const wisdomSlice = createSlice({
  name: 'wisdom',
  initialState,
  reducers: {
    fetchYoutubeShortsListStart(state) {
      state.youtubeShortsList.loading = true;
      state.youtubeShortsList.error = null;
    },
    fetchYoutubeShortsListSuccess(state, action) {
      state.youtubeShortsList.loading = false;
      const { data, totalCount } = action.payload;
      state.youtubeShortsList.data = data;
      state.youtubeShortsList.pagination.totalCount = totalCount;
      state.youtubeShortsList.error = null;
    },
    fetchYoutubeShortsListFailure(state, action) {
      state.youtubeShortsList.loading = false;
      state.youtubeShortsList.error = action.payload;
    },
    fetchYoutubeShortsLoading(state, action) {
      state.youtubeShortsList.loading = action.payload;
    },
    fetchSingleYoutubeShortsStart(state) {
      state.singleYoutubeShortsState.loading = true;
      state.singleYoutubeShortsState.error = null;
    },
    fetchSingleYoutubeShortsSuccess(state, action) {
      state.singleYoutubeShortsState.loading = false;
      state.singleYoutubeShortsState.data = action.payload;
      state.singleYoutubeShortsState.error = null;
    },
    fetchSingleYoutubeShortsFailure(state, action) {
      state.singleYoutubeShortsState.loading = false;
      state.singleYoutubeShortsState.error = action.payload;
    },
    addEditYoutubeShortsStart(state) {
      state.singleYoutubeShortsState.addEditLoading = true;
      state.singleYoutubeShortsState.error = null;
    },
    setYoutubeShortsData(state, action) {
      state.singleYoutubeShortsState.data = action.payload;
    },
    addEditYoutubeShortsSuccess(state) {
      state.singleYoutubeShortsState.addEditLoading = false;
      state.singleYoutubeShortsState.error = null;
    },
    addEditYoutubeShortsFailure(state, action) {
      state.singleYoutubeShortsState.addEditLoading = false;
      state.singleYoutubeShortsState.error = action.payload;
    },
    updateYoutubeShortsData(state, action) {
      const oldData = state.singleYoutubeShortsState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);

        state.singleYoutubeShortsState.data = newData;
      } else {
        state.singleYoutubeShortsState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    fetchWisdomCategoryListStart(state) {
      state.wisdomCategoryList.loading = true;
      state.wisdomCategoryList.error = null;
    },
    fetchWisdomCategoryListSuccess(state, action) {
      state.wisdomCategoryList.loading = false;
      const { data, totalCount } = action.payload;
      state.wisdomCategoryList.data = data;
      state.wisdomCategoryList.pagination.totalCount = totalCount;
      state.wisdomCategoryList.error = null;
    },
    fetchWisdomCategoryListFailure(state, action) {
      state.wisdomCategoryList.loading = false;
      state.wisdomCategoryList.error = action.payload;
    },
    fetchWisdomCategoryLoading(state, action) {
      state.wisdomCategoryList.loading = action.payload;
    },
    fetchSingleWisdomCategoryStart(state) {
      state.singleWisdomCategoryState.loading = true;
      state.singleWisdomCategoryState.error = null;
    },
    fetchSingleWisdomCategorySuccess(state, action) {
      state.singleWisdomCategoryState.loading = false;
      state.singleWisdomCategoryState.data = action.payload;
      state.singleWisdomCategoryState.error = null;
    },
    fetchSingleWisdomCategoryFailure(state, action) {
      state.singleWisdomCategoryState.loading = false;
      state.singleWisdomCategoryState.error = action.payload;
    },
    addEditWisdomCategoryStart(state) {
      state.singleWisdomCategoryState.addEditLoading = true;
      state.singleWisdomCategoryState.error = null;
    },
    addEditWisdomCategorySuccess(state) {
      state.singleWisdomCategoryState.addEditLoading = false;
      state.singleWisdomCategoryState.error = null;
    },
    addEditWisdomCategoryFailure(state, action) {
      state.singleWisdomCategoryState.addEditLoading = false;
      state.singleWisdomCategoryState.error = action.payload;
    },
    setWisdomCategoryData(state, action) {
      state.singleWisdomCategoryState.data = action.payload;
    },
    updateWisdomCategoryData(state, action) {
      const oldData = state.singleWisdomCategoryState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleWisdomCategoryState.data = newData;
      } else {
        state.singleWisdomCategoryState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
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
      state.singleWisdomListState.addEditLoading = true;
      state.singleWisdomListState.error = null;
    },
    addEditWisdomListSuccess(state) {
      state.singleWisdomListState.addEditLoading = false;
      state.singleWisdomListState.error = null;
    },
    addEditWisdomListFailure(state, action) {
      state.singleWisdomListState.addEditLoading = false;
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
    },
    fetchWisdomPodcastAlbumListStart(state) {
      state.wisdomPodcastAlbumList.loading = true;
      state.wisdomPodcastAlbumList.error = null;
    },
    fetchWisdomPodcastAlbumListSuccess(state, action) {
      state.wisdomPodcastAlbumList.loading = false;
      const { data, totalCount } = action.payload;
      state.wisdomPodcastAlbumList.data = data;
      state.wisdomPodcastAlbumList.pagination.totalCount = totalCount;
      state.wisdomPodcastAlbumList.error = null;
    },
    fetchWisdomPodcastAlbumListFailure(state, action) {
      state.wisdomPodcastAlbumList.loading = false;
      state.wisdomPodcastAlbumList.error = action.payload;
    },
    fetchSingleWisdomPodcastAlbumStart(state) {
      state.singleWisdomPodastAlbumState.loading = true;
      state.singleWisdomPodastAlbumState.error = null;
    },
    fetchSingleWisdomPodcastAlbumSuccess(state, action) {
      state.singleWisdomPodastAlbumState.loading = false;
      state.singleWisdomPodastAlbumState.data = action.payload;
      state.singleWisdomPodastAlbumState.error = null;
    },
    fetchSingleWisdomPodcastAlbumFailure(state, action) {
      state.singleWisdomPodastAlbumState.loading = false;
      state.singleWisdomPodastAlbumState.error = action.payload;
    },
    addEditWisdomPodcastAlbumStart(state) {
      state.singleWisdomPodastAlbumState.addEditLoading = true;
      state.singleWisdomPodastAlbumState.error = null;
    },
    addEditWisdomPodcastAlbumSuccess(state) {
      state.singleWisdomPodastAlbumState.addEditLoading = false;
      state.singleWisdomPodastAlbumState.error = null;
    },
    addEditWisdomPodcastAlbumFailure(state, action) {
      state.singleWisdomPodastAlbumState.addEditLoading = false;
      state.singleWisdomPodastAlbumState.error = action.payload;
    },
    setWisdomPodcastAlbumData(state, action) {
      state.singleWisdomPodastAlbumState.data = action.payload;
    },
    updateWisdomPodcastAlbumData(state, action) {
      const oldData = state.singleWisdomPodastAlbumState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleWisdomPodastAlbumState.data = newData;
      } else {
        state.singleWisdomPodastAlbumState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    setWisdomPodcastEpisodeData(state, action) {
      state.singleWisdomPodcastEpisode.data = action.payload;
    },
    updateWisdomPodcastEpisodeData(state, action) {
      const oldData = state.singleWisdomPodcastEpisode.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleWisdomPodcastEpisode.data = newData;
      } else {
        state.singleWisdomPodcastEpisode.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditWisdomPodcastEpisodeStart(state) {
      state.singleWisdomPodcastEpisode.addEditLoading = true;
      state.singleWisdomPodcastEpisode.error = null;
    },
    addEditWisdomPodcastEpisodeSuccess(state) {
      state.singleWisdomPodcastEpisode.addEditLoading = false;
      state.singleWisdomPodcastEpisode.error = null;
    },
    addEditWisdomPodcastEpisodeFailure(state, action) {
      state.singleWisdomPodcastEpisode.addEditLoading = false;
      state.singleWisdomPodcastEpisode.error = action.payload;
    },
    fetchWisdomPodcastEpisodeListStart(state) {
      state.wisdomPodcastEpisodeList.loading = true;
      state.wisdomPodcastEpisodeList.error = null;
    },
    fetchWisdomPodcastEpisodeListSuccess(state, action) {
      state.wisdomPodcastEpisodeList.loading = false;
      const { data, totalCount } = action.payload;
      state.wisdomPodcastEpisodeList.data = data;
      state.wisdomPodcastEpisodeList.pagination.totalCount = totalCount;
      state.wisdomPodcastEpisodeList.error = null;
    },
    fetchWisdomPodcastEpisodeListFailure(state, action) {
      state.wisdomPodcastEpisodeList.loading = false;
      state.wisdomPodcastEpisodeList.error = action.payload;
    },
    fetchSingleWisdomPodcastEpisodeStart(state) {
      state.singleWisdomPodcastEpisode.loading = true;
      state.singleWisdomPodcastEpisode.error = null;
    },
    fetchSingleWisdomPodcastEpisodeSuccess(state, action) {
      state.singleWisdomPodcastEpisode.loading = false;
      state.singleWisdomPodcastEpisode.data = action.payload;
      state.singleWisdomPodcastEpisode.error = null;
    },
    fetchSingleWisdomPodcastEpisodeFailure(state, action) {
      state.singleWisdomPodcastEpisode.loading = false;
      state.singleWisdomPodcastEpisode.error = action.payload;
    }
  }
});

export const {
  fetchWisdomCategoryListStart,
  fetchWisdomCategoryListSuccess,
  fetchWisdomCategoryListFailure,
  addEditWisdomCategoryStart,
  addEditWisdomCategorySuccess,
  addEditWisdomCategoryFailure,
  setWisdomCategoryData,
  updateWisdomCategoryData,
  fetchSingleWisdomCategoryStart,
  fetchSingleWisdomCategorySuccess,
  fetchSingleWisdomCategoryFailure,
  fetchWisdomCategoryLoading,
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
  fetchSingleWisdomListFailure,
  fetchWisdomPodcastAlbumListStart,
  fetchWisdomPodcastAlbumListSuccess,
  fetchWisdomPodcastAlbumListFailure,
  fetchSingleWisdomPodcastAlbumStart,
  fetchSingleWisdomPodcastAlbumSuccess,
  fetchSingleWisdomPodcastAlbumFailure,
  addEditWisdomPodcastAlbumStart,
  addEditWisdomPodcastAlbumSuccess,
  addEditWisdomPodcastAlbumFailure,
  setWisdomPodcastAlbumData,
  updateWisdomPodcastAlbumData,
  setWisdomPodcastEpisodeData,
  updateWisdomPodcastEpisodeData,
  addEditWisdomPodcastEpisodeStart,
  addEditWisdomPodcastEpisodeSuccess,
  addEditWisdomPodcastEpisodeFailure,
  fetchWisdomPodcastEpisodeListStart,
  fetchWisdomPodcastEpisodeListSuccess,
  fetchWisdomPodcastEpisodeListFailure,
  fetchSingleWisdomPodcastEpisodeStart,
  fetchSingleWisdomPodcastEpisodeSuccess,
  fetchSingleWisdomPodcastEpisodeFailure,

  fetchYoutubeShortsListStart,
  fetchYoutubeShortsListSuccess,
  fetchYoutubeShortsLoading,
  fetchYoutubeShortsListFailure,
  addEditYoutubeShortsStart,
  addEditYoutubeShortsSuccess,
  addEditYoutubeShortsFailure,
  fetchSingleYoutubeShortsStart,
  fetchSingleYoutubeShortsFailure,
  fetchSingleYoutubeShortsSuccess,
  setYoutubeShortsData,
  updateYoutubeShortsData
} = wisdomSlice.actions;
export default wisdomSlice.reducer;
