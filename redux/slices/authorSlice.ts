import { BaseState } from '@/types/globals';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { cloneDeep } from 'lodash';
import { processNestedFields } from '@/utils/UploadNestedFiles';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';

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
    loading: null,
    error: null
  } as BaseState<IAuthor | null>
};

export const addEditAuthor = createAsyncThunk<any, null, { state: RootState }>(
  'books/author',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        author: {
          authorState: { data }
        }
      } = getState();

      dispatch(addEditAuthorStart());

      console.log('start 1');
      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const clonedData = cloneDeep(data);

      let updatedBanner_Image = {};
      if (clonedData.banner_image) {
        updatedBanner_Image = await processNestedFields(
          clonedData.banner_image || {}
        );
        clonedData.banner_image = updatedBanner_Image as string;
      }
      console.log('start 3', clonedData);

      // Create FormData for API request
      const formData = new FormData();
      console.log('short 1');
      Object.entries(clonedData).forEach(([key, value]) => {
        console.log('short 2');
        if (value !== undefined && value !== null) {
          console.log('short 3');
          if (typeof value === 'object') {
            console.log('short 4');
            Object.entries(value).forEach(([lang, langValue]) => {
              console.log('short 5', key, lang, langValue);
              formData.append(`${key}[${lang}]`, langValue as string);
              console.log('short 6', formData);
            });
          } else {
            console.log('short 7');
            formData.append(key, value as string | Blob);
          }
        }
      });

      console.log('formdata', formData);

      // API Request
      let response = await fetchApi('/author/createorupdateauthor', {
        method: 'POST',
        body: formData
      });

      if (response?.success) {
        dispatch(addEditAuthorSuccess(response.data));
        dispatch(setAuthor(null));
        dispatch(fetchAuthor(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!';
        dispatch(addEditAuthorFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!';
      dispatch(addEditAuthorFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchAuthor = createAsyncThunk<
  IAuthor,
  string | null,
  { state: RootState }
>('author/fetch', async (input, { dispatch, rejectWithValue, getState }) => {
  try {
    dispatch(fetchAuthorStart());
    const response = await fetchApi(`/author/getauthor/`, {
      method: 'GET'
    });

    if (response?.success) {
      dispatch(fetchAuthorSuccess(response.data));
      return response;
    } else {
      const errorMsg = response?.data?.message || 'Something Went Wrong';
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
    addEditAuthorSuccess: (state, action) => {
      state.authorState.loading = false;
      state.authorState.data = action.payload;
    },
    addEditAuthorFailure: (state, action) => {
      state.authorState.loading = false;
      state.authorState.error = action.payload;
    },
    fetchAuthorStart: (state) => {
      state.authorState.loading = true;
      state.authorState.error = null;
    },
    fetchAuthorSuccess: (state, action) => {
      state.authorState.loading = false;
      state.authorState.data = action.payload;
      state.authorState.error = null;
    },
    fetchAuthorFailure: (state, action) => {
      state.authorState.loading = false;
      state.authorState.error = action.payload;
    },
    setAuthor(state, action) {
      state.authorState.data = action.payload;
    },
    updateAuthor(state, action) {
      const oldData = state.authorState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData: IAuthor = {
          name: { en: '', hi: '' },
          slug: { en: '', hi: '' },
          description: { en: '', hi: '' },
          banner_image: '',
          ...oldData
        };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.authorState.data = newData;
      }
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
  fetchAuthorFailure,
  updateAuthor,
  setAuthor
} = authorSlice.actions;

// Export reducer
export default authorSlice.reducer;
