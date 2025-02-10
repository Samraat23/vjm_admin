import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';

import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { RootState } from '@/redux/store';
import { ITag } from '../tagsSlice';
import { IPublicationCategory } from '../publicationSlice';
import { IAuthor } from './authorSlice';
import { IPublisher } from './publisherSlice';
interface ISpiritualBook {
  height: number;
  width: number;
  weight: number;
}

export type IBook = BaseModel & {
  title?: string;
  slug?: string;
  shortDescription?: string;
  active?: boolean;
  mrp?: number;
  selling_price?: number;
  edition?: string;
  no_of_pages?: number;
  sku_code?: string;
  isbn_code?: string;
  sequence?: number;
  rating?: number;
  language?: 'hi' | 'en';
  publish_date?: Date;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  tags?: ITag[];
  categories?: IPublicationCategory[];
  authors?: IAuthor[];
  publishers?: IPublisher[];
  book_type: 'ebook' | 'spiritual';
  spiritual_book?: ISpiritualBook;
  desk_banner_image?: File[];
  mob_banner_image?: File[];
  thumbnail_image?: File[];
  featured_image?: File[];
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

const initialState = {
  bookList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IBook[]>,
  singleBookListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IBook | null>
};

// Book List Section
export const addEditBookList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'book/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        book: {
          singleBookListState: { data }
        }
      } = getState();

      dispatch(addEditBookListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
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
        language: data.language,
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
        dispatch(addEditBookListSuccess());
        dispatch(fetchWisdomList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditBookListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditBookListFailure(errorMsg));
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
              data: response.bookList,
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

const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    setWisdomListData(state, action) {
      state.singleBookListState.data = action.payload;
    },
    updateWisdomListData(state, action) {
      const oldData = state.singleBookListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleBookListState.data = newData;
      } else {
        state.singleBookListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditBookListStart(state) {
      state.singleBookListState.loading = true;
      state.singleBookListState.error = null;
    },
    addEditBookListSuccess(state) {
      state.singleBookListState.loading = false;
      state.singleBookListState.error = null;
    },
    addEditBookListFailure(state, action) {
      state.singleBookListState.loading = false;
      state.singleBookListState.error = action.payload;
    },
    fetchWisdomListStart(state) {
      state.bookList.loading = true;
      state.bookList.error = null;
    },
    fetchWisdomListSuccess(state, action) {
      state.bookList.loading = false;
      const { data, totalCount } = action.payload;
      state.bookList.data = data;
      state.bookList.pagination.totalCount = totalCount;
      state.bookList.error = null;
    },
    fetchWisdomListFailure(state, action) {
      state.bookList.loading = false;
      state.bookList.error = action.payload;
    },
    fetchSingleWisdomListStart(state) {
      state.singleBookListState.loading = true;
      state.singleBookListState.error = null;
    },
    fetchSingleWisdomListSuccess(state, action) {
      state.singleBookListState.loading = false;
      state.singleBookListState.data = action.payload;
      state.singleBookListState.error = null;
    },
    fetchSingleWisdomListFailure(state, action) {
      state.singleBookListState.loading = false;
      state.singleBookListState.error = action.payload;
    }
  }
});

export const {
  setWisdomListData,
  updateWisdomListData,
  addEditBookListStart,
  addEditBookListSuccess,
  addEditBookListFailure,
  fetchWisdomListStart,
  fetchWisdomListSuccess,
  fetchWisdomListFailure,
  fetchSingleWisdomListStart,
  fetchSingleWisdomListSuccess,
  fetchSingleWisdomListFailure
} = bookSlice.actions;
export default bookSlice.reducer;
