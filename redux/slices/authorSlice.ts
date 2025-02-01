import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';

// Define author type
export type IAuthor = {
  name: {
    en: string;
    hi: string;
  };
  slug: {
    en: string;
    hi: string;
  };
  description: {
    en: string;
    hi: string;
  };
  banner_image: string;
};

// Initial state
const initialState = {
  authorState: {
    data: null,
    loading: false,
    error: null
  } as BaseState<IAuthor | null>
};

// **1️⃣ Async Thunk for Adding or Updating an Author**
export const addEditAuthor = createAsyncThunk<
  any,
  IAuthor,
  { state: RootState }
>('author/addEdit', async (authorData, { dispatch, rejectWithValue }) => {
  try {
    dispatch(addEditAuthorStart());

    // Clone data to avoid mutations
    const clonedData = cloneDeep(authorData);

    // Process images if necessary
    if (clonedData.banner_image) {
      clonedData.banner_image = await processNestedFields(
        clonedData.banner_image
      );
    }

    // Create FormData for API request
    const formData = new FormData();
    Object.entries(clonedData).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        if (typeof value === 'object') {
          Object.entries(value).forEach(([lang, langValue]) => {
            formData.append(`${key}[${lang}]`, langValue as string);
          });
        } else {
          formData.append(key, value as string | Blob);
        }
      }
    });

    // API Request
    let response = await fetchApi('/author/createOrUpdate', {
      method: 'POST',
      body: formData
    });

    if (response?.success) {
      dispatch(addEditAuthorSuccess(response.data));
      return response.data;
    } else {
      const errorMsg = response?.message ?? 'Something Went Wrong!';
      dispatch(addEditAuthorFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!';
    dispatch(addEditAuthorFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

// **2️⃣ Async Thunk for Fetching an Author**
export const fetchAuthor = createAsyncThunk<
  IAuthor,
  string | null,
  { state: RootState }
>('author/fetch', async (authorId, { dispatch, rejectWithValue }) => {
  try {
    dispatch(fetchAuthorStart());

    const response = await fetchApi(`/author/get/${authorId ?? ''}`, {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchAuthorSuccess(response.data));
      return response.data;
    } else {
      const errorMsg = response?.message || 'Something Went Wrong';
      dispatch(fetchAuthorFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message || 'Something Went Wrong';
    dispatch(fetchAuthorFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

// **3️⃣ Author Slice**
const authorSlice = createSlice({
  name: 'author',
  initialState,
  reducers: {
    addEditAuthorStart: (state) => {
      state.authorState.loading = true;
      state.authorState.error = null;
    },
    addEditAuthorSuccess: (state, action: PayloadAction<IAuthor>) => {
      state.authorState.loading = false;
      state.authorState.data = action.payload;
    },
    addEditAuthorFailure: (state, action: PayloadAction<string>) => {
      state.authorState.loading = false;
      state.authorState.error = action.payload;
    },
    fetchAuthorStart: (state) => {
      state.authorState.loading = true;
      state.authorState.error = null;
    },
    fetchAuthorSuccess: (state, action: PayloadAction<IAuthor>) => {
      state.authorState.loading = false;
      state.authorState.data = action.payload;
    },
    fetchAuthorFailure: (state, action: PayloadAction<string>) => {
      state.authorState.loading = false;
      state.authorState.error = action.payload;
    }
  }
});

// Export actions
export const {
  addEditAuthorStart,
  addEditAuthorSuccess,
  addEditAuthorFailure,
  fetchAuthorStart,
  fetchAuthorSuccess,
  fetchAuthorFailure
} = authorSlice.actions;

// Export reducer
export default authorSlice.reducer;
