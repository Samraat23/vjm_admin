import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { uploadAWSFile } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IFeaturedStories = BaseModel & {
  title?: string;
  slug?: string;
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeyword?: string;
  customCode?: string;
  seoImage?: string;
  active?: boolean;
  readMore?: boolean;
  media?: boolean;
  interview?: boolean;
  collabrativeProgram?: boolean;
  thumbnailImage?: File[] | string;
  contentItems?: { type: 'video' | 'image'; value: string }[];
  web?: {
    title: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    description: {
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
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    description: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  featuredStoriesList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IFeaturedStories[]>,
  singleFeaturedStoriesState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IFeaturedStories | null>
};

export const addEditFeaturedStoriesList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        featuredstories: {
          singleFeaturedStoriesState: { data }
        }
      } = getState();

      dispatch(addEditFeaturedStoriesListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      if (clonedData?.contentItems?.length) {
        const updatedItems = await Promise.all(
          clonedData?.contentItems?.map(
            async (item: { type: 'video' | 'image'; value: any }) => {
              if (item?.type === 'image' && item?.value instanceof File) {
                const updatedUrl = await uploadAWSFile(item.value);
                return { ...item, value: updatedUrl };
              }
              return item; // return video items or already-uploaded image URLs as is
            }
          )
        );

        if (clonedData) {
          clonedData.contentItems = updatedItems;
        }
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        slug: data.slug,
        sequence: data.sequence,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        readMore: data.readMore,
        media: data.media,
        interview: data.interview,
        collabrativeProgram: data.collabrativeProgram,
        metaKeyword: data.metaKeyword,
        customCode: data.customCode,
        seoImage: data.seoImage,
        active: data.active,
        thumbnailImage: data.thumbnailImage,
        contentItems: clonedData.contentItems
          ? JSON.stringify(clonedData?.contentItems)
          : undefined,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/news/featured-stories/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/news/featured-stories/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditFeaturedStoriesListSuccess());
        dispatch(fetchFeaturedStoriesList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditFeaturedStoriesListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditFeaturedStoriesListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchFeaturedStoriesList = createAsyncThunk<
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
  'news/fetchFeaturedStoriesList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchFeaturedStoriesListStart());

      const response = await fetchApi(
        `/news/featured-stories/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchFeaturedStoriesListSuccess({
              data: response.featuredStoriesList,
              totalCount: response.totalFeaturedStoriesCount
            })
          );
        } else {
          dispatch(fetchStoriesExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchFeaturedStoriesListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleFeaturedStoriesList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/fetchSingleFeaturedStories',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleFeaturedStoriesListStart());
      const response = await fetchApi(
        `/news/featured-stories/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleFeaturedStoriesListSuccess(response.featuredStoriesData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleFeaturedStoriesListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleFeaturedStoriesListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const featuredStoriesSlice = createSlice({
  name: 'featuredstories',
  initialState,
  reducers: {
    setFeaturedStoriesListData(state, action) {
      state.singleFeaturedStoriesState.data = action.payload;
    },
    updateFeaturedStoriesListData(state, action) {
      const oldData = state.singleFeaturedStoriesState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleFeaturedStoriesState.data = newData;
      } else {
        state.singleFeaturedStoriesState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditFeaturedStoriesListStart(state) {
      state.singleFeaturedStoriesState.loading = true;
      state.singleFeaturedStoriesState.error = null;
    },
    addEditFeaturedStoriesListSuccess(state) {
      state.singleFeaturedStoriesState.loading = false;
      state.singleFeaturedStoriesState.error = null;
    },
    addEditFeaturedStoriesListFailure(state, action) {
      state.singleFeaturedStoriesState.loading = false;
      state.singleFeaturedStoriesState.error = action.payload;
    },
    fetchFeaturedStoriesListStart(state) {
      state.featuredStoriesList.loading = true;
      state.featuredStoriesList.error = null;
    },
    fetchFeaturedStoriesListSuccess(state, action) {
      state.featuredStoriesList.loading = false;
      const { data, totalCount } = action.payload;
      state.featuredStoriesList.data = data;
      state.featuredStoriesList.pagination.totalCount = totalCount;
      state.featuredStoriesList.error = null;
    },
    fetchFeaturedStoriesListFailure(state, action) {
      state.featuredStoriesList.loading = false;
      state.featuredStoriesList.error = action.payload;
    },
    fetchSingleFeaturedStoriesListStart(state) {
      state.singleFeaturedStoriesState.loading = true;
      state.singleFeaturedStoriesState.error = null;
    },
    fetchSingleFeaturedStoriesListSuccess(state, action) {
      state.singleFeaturedStoriesState.loading = false;
      state.singleFeaturedStoriesState.data = action.payload;
      state.singleFeaturedStoriesState.error = null;
    },
    fetchSingleFeaturedStoriesListFailure(state, action) {
      state.singleFeaturedStoriesState.loading = false;
      state.singleFeaturedStoriesState.error = action.payload;
    },
    fetchStoriesExportLoading(state, action) {
      state.featuredStoriesList.loading = action.payload;
    }
  }
});

export const {
  setFeaturedStoriesListData,
  updateFeaturedStoriesListData,
  addEditFeaturedStoriesListStart,
  addEditFeaturedStoriesListSuccess,
  addEditFeaturedStoriesListFailure,
  fetchFeaturedStoriesListStart,
  fetchFeaturedStoriesListSuccess,
  fetchFeaturedStoriesListFailure,
  fetchSingleFeaturedStoriesListStart,
  fetchSingleFeaturedStoriesListSuccess,
  fetchSingleFeaturedStoriesListFailure,
  fetchStoriesExportLoading
} = featuredStoriesSlice.actions;
export default featuredStoriesSlice.reducer;
