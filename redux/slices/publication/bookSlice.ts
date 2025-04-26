import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';

import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields, uploadAWSFile } from '@/utils/UploadNestedFiles';
import { RootState } from '@/redux/store';
import { ITag } from '../tagsSlice';
import { IAuthor } from './authorSlice';
import { IPublisher } from './publisherSlice';
import { IPublicationCategory } from './categorySlice';
interface ISpiritualBook {
  height: number;
  width: number;
  weight: number;
  binding: number;
}

export type IBook = BaseModel & {
  title?: string;
  slug?: string;
  shortDescription?: string;
  active?: boolean;
  mrp?: number;
  selling_price?: number;
  edition?: string;
  our_status?: boolean;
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
  customCode?: string;
  seoImage?: string;
  tags?: ITag[];
  categories?: IPublicationCategory[];
  authors?: IAuthor[];
  publishers?: IPublisher[];
  book_type?: {
    ebook: boolean;
    spiritual: boolean;
  };
  spiritual_book?: ISpiritualBook;
  desk_banner_image?: File[] | string;
  mob_banner_image?: File[] | string;
  thumbnail_image?: File[] | string;
  featured_image?: File[] | string;
  other_images?: File[] | string[];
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
    addEditLoading: null,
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

      const existingUrls = (data.other_images || []).filter(
        (item: any) => typeof item === 'string'
      ); // Keep existing URLs
      const newFiles = (data.other_images || []).filter(
        (item: any) => item instanceof File
      ); // Identify new files
      const uploadedUrls = await Promise.all(newFiles.map(uploadAWSFile));
      const updatedOtherImages = [...existingUrls, ...uploadedUrls];

      const formData = new FormData();
      const reqData: any = {
        title: data.title,
        shortDescription: data.shortDescription,
        slug: data.slug,
        mrp: data.mrp,
        selling_price: data.selling_price,
        edition: data.edition,
        no_of_pages: data.no_of_pages,
        our_status: data.our_status,
        rating: data.rating,
        sku_code: data.sku_code,
        isbn_code: data.isbn_code,
        publish_date: data.publish_date,
        tags: data.tags ? data.tags?.map((tag) => tag?._id).join(',') : [],
        categories: data.tags
          ? data.categories?.map((cat) => cat?._id).join(',')
          : [],
        authors: data.authors
          ? data.authors?.map((author) => author?._id).join(',')
          : [],
        publishers: data.publishers
          ? data.publishers?.map((publisher) => publisher?._id).join(',')
          : [],
        language: data.language,
        book_type: data.book_type ? JSON.stringify(data?.book_type) : undefined,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        customCode: data.customCode,
        seoImage: data.seoImage,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        spiritual_book: data.spiritual_book
          ? JSON.stringify(data.spiritual_book)
          : undefined,
        sequence: data.sequence,
        desk_banner_image: data.desk_banner_image,
        mob_banner_image: data.mob_banner_image,
        featured_image: data.featured_image,
        thumbnail_image: data.thumbnail_image,
        other_images: updatedOtherImages
          ? JSON.stringify(updatedOtherImages)
          : undefined,
        active: data.active
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/publication/book-list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/publication/book-list/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditBookListSuccess());
        dispatch(fetchBookList());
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

export const fetchBookList = createAsyncThunk<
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
  'book/fetchBookList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchBookListStart());
      const response = await fetchApi(
        `/publication/book-list/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchBookListSuccess({
              data: response.publicationBookList,
              totalCount: response.totalWisdomPublicationBooks
            })
          );
        } else {
          dispatch(fetchBookExportLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchBookListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleBookList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'book/getSingleBookList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomListStart());
      const response = await fetchApi(
        `/publication/book-list/get/${entityId}`,
        {
          method: 'GET'
        }
      );

      if (response?.success) {
        dispatch(fetchSingleWisdomListSuccess(response.wisdomBookData));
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
    setBookListData(state, action) {
      state.singleBookListState.data = action.payload;
    },
    updateBookListData(state, action) {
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
      state.singleBookListState.addEditLoading = true;
      state.singleBookListState.error = null;
    },
    addEditBookListSuccess(state) {
      state.singleBookListState.addEditLoading = false;
      state.singleBookListState.error = null;
    },
    addEditBookListFailure(state, action) {
      state.singleBookListState.addEditLoading = false;
      state.singleBookListState.error = action.payload;
    },
    fetchBookListStart(state) {
      state.bookList.loading = true;
      state.bookList.error = null;
    },
    fetchBookListSuccess(state, action) {
      state.bookList.loading = false;
      const { data, totalCount } = action.payload;
      state.bookList.data = data;
      state.bookList.pagination.totalCount = totalCount;
      state.bookList.error = null;
    },
    fetchBookListFailure(state, action) {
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
    },
    fetchBookExportLoading(state, action) {
      state.bookList.loading = action.payload;
    }
  }
});

export const {
  setBookListData,
  updateBookListData,
  addEditBookListStart,
  addEditBookListSuccess,
  addEditBookListFailure,
  fetchBookListStart,
  fetchBookListSuccess,
  fetchBookListFailure,
  fetchSingleWisdomListStart,
  fetchSingleWisdomListSuccess,
  fetchSingleWisdomListFailure,
  fetchBookExportLoading
} = bookSlice.actions;
export default bookSlice.reducer;
