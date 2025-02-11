import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IBookFaq = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  type?: 'spiritual' | 'ebook' | 'jeeven' | 'enews';
  web?: {
    question: {
      en?: string;
      hi?: string;
    };
    answer: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
  app?: {
    question: {
      en?: string;
      hi?: string;
    };
    answer: {
      en?: string;
      hi?: string;
    };
    active: boolean;
  };
};

const initialState = {
  bookListFaq: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IBookFaq[]>,
  singleBookListFaqState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IBookFaq | null>
};

// Book List FAQ Section
export const addEditBookListFaq = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'bookFaq/addEditListFaq',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        bookListFaq: {
          singleBookListFaqState: { data }
        }
      } = getState();

      dispatch(addEditBookListFaqStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        type: data.type,
        sequence: data.sequence,
        web: data.web ? JSON.stringify(data.web) : undefined,
        app: data.app ? JSON.stringify(data.app) : undefined,
        active: data.active
      };

      console.log('this is a reqData', reqData);
      console.log('Run 1');
      Object.entries(reqData).forEach(([key, value]) => {
        console.log('Run 2');
        if (value !== undefined && value !== null) {
          console.log('Run 3');
          formData.append(key, value as string | Blob);
          console.log('Run 4');
        }
        console.log('Run 5');
      });

      console.log('this is a Data going', formData);

      let response;
      if (!entityId) {
        response = await fetchApi(
          '/publication/booklistfaq/createBookListFaq',
          {
            method: 'POST',
            body: formData
          }
        );
      } else {
        response = await fetchApi(
          `/publication/booklistfaq/updatebooklistfaq/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditBookListFaqSuccess());
        dispatch(fetchBookListFaq());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditBookListFaqFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditBookListFaqFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchBookListFaq = createAsyncThunk<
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
  'book/fetchBookListFaq',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      console.log('The input field value is:', input);
      dispatch(fetchBookListFaqStart());
      const response = await fetchApi(
        `/publication/booklistfaq/getallbooklistfaq?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      console.log('this is a data ', response);
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchBookListFaqSuccess({
              data: response.publicationBookListFaq,
              totalCount: response.totalWisdomPublicationBooksFaq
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
      dispatch(fetchBookListFaqFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleBookListFaq = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'book/getSingleBookList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleWisdomListFaqStart());
      const response = await fetchApi(`/publication/book/get/${entityId}`, {
        method: 'GET'
      });
      console.log('this is a Publication data', response);
      if (response?.success) {
        dispatch(fetchSingleWisdomListFaqSuccess(response.wisdomBookData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleWisdomListFaqFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleWisdomListFaqFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const bookFaqSlice = createSlice({
  name: 'bookFaq',
  initialState,
  reducers: {
    setBookListFaqData(state, action) {
      state.singleBookListFaqState.data = action.payload;
    },
    updateBookListFaqData(state, action) {
      const oldData = state.singleBookListFaqState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleBookListFaqState.data = newData;
      } else {
        state.singleBookListFaqState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditBookListFaqStart(state) {
      state.singleBookListFaqState.loading = true;
      state.singleBookListFaqState.error = null;
    },
    addEditBookListFaqSuccess(state) {
      state.singleBookListFaqState.loading = false;
      state.singleBookListFaqState.error = null;
    },
    addEditBookListFaqFailure(state, action) {
      state.singleBookListFaqState.loading = false;
      state.singleBookListFaqState.error = action.payload;
    },
    fetchBookListFaqStart(state) {
      state.bookListFaq.loading = true;
      state.bookListFaq.error = null;
    },
    fetchBookListFaqSuccess(state, action) {
      state.bookListFaq.loading = false;
      const { data, totalCount } = action.payload;
      console.log('The data and totalCount is called', data, totalCount);
      state.bookListFaq.data = data;
      state.bookListFaq.pagination.totalCount = totalCount;
      state.bookListFaq.error = null;
    },
    fetchBookListFaqFailure(state, action) {
      state.bookListFaq.loading = false;
      state.bookListFaq.error = action.payload;
    },
    fetchSingleWisdomListFaqStart(state) {
      state.singleBookListFaqState.loading = true;
      state.singleBookListFaqState.error = null;
    },
    fetchSingleWisdomListFaqSuccess(state, action) {
      state.singleBookListFaqState.loading = false;
      state.singleBookListFaqState.data = action.payload;
      state.singleBookListFaqState.error = null;
    },
    fetchSingleWisdomListFaqFailure(state, action) {
      state.singleBookListFaqState.loading = false;
      state.singleBookListFaqState.error = action.payload;
    },
    fetchBookExportLoading(state, action) {
      state.bookListFaq.loading = action.payload;
    }
  }
});

export const {
  setBookListFaqData,
  updateBookListFaqData,
  addEditBookListFaqStart,
  addEditBookListFaqSuccess,
  addEditBookListFaqFailure,
  fetchBookListFaqStart,
  fetchBookListFaqSuccess,
  fetchBookListFaqFailure,
  fetchSingleWisdomListFaqStart,
  fetchSingleWisdomListFaqSuccess,
  fetchSingleWisdomListFaqFailure,
  fetchBookExportLoading
} = bookFaqSlice.actions;
export default bookFaqSlice.reducer;
