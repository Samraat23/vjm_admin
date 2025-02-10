import { BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { title } from 'process';

// Define author type
export type IAuthor = {
  _id: string;
  name: string;
  slug: string;
  title: {
    en: String;
    hi: String;
  };
  banner_image: string;
  thumbnail_image: string;
  author_image: string;
};

// Initial state
const initialState = {
  authorList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IAuthor[]>,
  singleAuthorState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IAuthor | null>
};

export const fetchAuthorList = createAsyncThunk<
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
  'author/fetchAuthorList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    console.log('starte data 1');
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchAuthorListStart());
      console.log('starte data 2');
      const response = await fetchApi(
        `/publication/author/all?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      console.log('starte data 3');

      console.log('Fect all data in Author', response);

      if (response?.success) {
        console.log('starte data 4');
        if (!input?.exportData) {
          console.log('starte data 5');
          dispatch(
            fetchAuthorListSuccess({
              data: response.authorList,
              totalCount: response.totalAuthor
            })
          );
          console.log('starte data 6');
        } else {
          console.log('starte data 7');
          dispatch(fetchAuthorLoading(false));
        }
        console.log('starte data 8');
        console.log('data repose in author', response);
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchAuthorListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditAuthor = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('author/add', async (entityId, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      author: {
        singleAuthorState: { data }
      }
    } = getState();

    dispatch(addEditAuthorStart());
    console.log('This is are Data', data);

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    const formData = new FormData();
    const reqData: any = {
      name: data.name,
      slug: data.slug,
      title: data.title ? JSON.stringify(data.title) : undefined,
      author_image: data.author_image,
      banner_image: data.banner_image,
      thumbnail_image: data.thumbnail_image
    };
    console.log('Start Data', reqData);
    Object.entries(reqData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value as string | Blob);
      }
    });
    let response;
    if (!entityId) {
      response = await fetchApi('/publication/author/create', {
        method: 'POST',
        body: formData
      });
    } else {
      response = await fetchApi(`/publication/author/update/${entityId}`, {
        method: 'PUT',
        body: formData
      });
    }

    if (response?.success) {
      dispatch(addEditAuthorSuccess());
      dispatch(fetchAuthorList());
      return response;
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditAuthorFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditAuthorFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

export const fetchSingleAuthor = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'author/getsingleauthor',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleAuthorStart());
      const response = await fetchApi(`/publication/author/get/${entityId}`, {
        method: 'GET'
      });

      console.log('rest data', response);
      if (response?.success) {
        dispatch(fetchSingleAuthorSuccess(response.authorData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleAuthorFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleAuthorFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const authorSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {
    fetchAuthorListStart(state) {
      state.authorList.loading = true;
      state.authorList.error = null;
    },
    fetchAuthorListSuccess(state, action) {
      state.authorList.loading = false;
      const { data, totalCount } = action.payload;
      state.authorList.data = data;
      state.authorList.pagination.totalCount = totalCount;
      state.authorList.error = null;
    },
    fetchAuthorListFailure(state, action) {
      state.authorList.loading = false;
      state.authorList.error = action.payload;
    },
    fetchAuthorLoading(state, action) {
      state.authorList.loading = action.payload;
    },
    fetchSingleAuthorStart(state) {
      state.singleAuthorState.loading = true;
      state.singleAuthorState.error = null;
    },
    fetchSingleAuthorSuccess(state, action) {
      state.singleAuthorState.loading = false;
      state.singleAuthorState.data = action.payload;
      state.singleAuthorState.error = null;
    },
    fetchSingleAuthorFailure(state, action) {
      state.singleAuthorState.loading = false;
      state.singleAuthorState.error = action.payload;
    },
    addEditAuthorStart(state) {
      state.singleAuthorState.loading = true;
      state.singleAuthorState.error = null;
    },
    setAuthorData(state, action) {
      state.singleAuthorState.data = action.payload;
    },
    addEditAuthorSuccess(state) {
      state.singleAuthorState.loading = false;
      state.singleAuthorState.error = null;
    },
    addEditAuthorFailure(state, action) {
      state.singleAuthorState.loading = false;
      state.singleAuthorState.error = action.payload;
    },
    updateAuthorData(state, action) {
      console.log('Update State Data', state, action);
      const oldData = state.singleAuthorState.data;
      const keyFirst = Object.keys(action.payload)[0];
      console.log('Update State Data 2', oldData, keyFirst);

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleAuthorState.data = newData;
      } else {
        state.singleAuthorState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

// Export actions
export const {
  fetchAuthorListStart,
  fetchAuthorListSuccess,
  fetchAuthorLoading,
  fetchAuthorListFailure,
  addEditAuthorStart,
  addEditAuthorSuccess,
  addEditAuthorFailure,
  fetchSingleAuthorStart,
  fetchSingleAuthorFailure,
  fetchSingleAuthorSuccess,
  setAuthorData,
  updateAuthorData
} = authorSlice.actions;

// Export reducer
export default authorSlice.reducer;
