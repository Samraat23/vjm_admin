import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../../store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { ITag } from '../tagsSlice';

export type IPublicationCategory = BaseModel & {
  name?: string;
  slug?: string;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  sequence?: number;
  tags?: ITag[];
  banner_image?: File[];
  logo_image?: File[];
  thumbnail_image?: File[];
  web?: {
    title: {
      en: string;
      hi: string;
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
      en: string;
      hi: string;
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
  publicationCategoryList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPublicationCategory[]>,
  singlePublicationCategoryState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPublicationCategory | null>,
  currentPublicationCategoryState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPublicationCategory | null>
};

export const fetchPublicationCategoryList = createAsyncThunk<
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
  'publication/fetchPublicationCategoryList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPublicationCategoryListStart());
      const response = await fetchApi(
        `/publication/category/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPublicationCategoryListSuccess({
              data: response.publicationCategoryList,
              totalCount: response.totalPublicationCategory
            })
          );
        } else {
          dispatch(fetchPublicationCategoryLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPublicationCategoryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPublicationCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'publication/add',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        publicationcategory: {
          singlePublicationCategoryState: { data }
        }
      } = getState();

      dispatch(addEditPublicationCategoryStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }
      console.log('Testing FomrData 1', data);

      const formData = new FormData();
      const reqData: any = {
        name: data?.name,
        slug: data?.slug,
        metaTitle: data?.metaTitle,
        sequence: data?.sequence,
        tags: data.tags ? data.tags?.map((tag) => tag?._id).join(',') : [],
        metaKeywords: data?.metaKeywords,
        metaDescription: data?.metaDescription,
        web: data?.web ? JSON.stringify(data.web) : undefined,
        app: data?.app ? JSON.stringify(data.app) : undefined,
        logo_image: data?.logo_image,
        banner_image: data?.banner_image,
        active: data?.active,
        thumbnail_image: data?.thumbnail_image
      };
      console.log('Testing FomrData 2', reqData);

      Object.entries(reqData).forEach(([key, value]) => {
        console.log('Testing FomrData 3', key);
        if (value !== undefined && value !== null) {
          console.log('Testing FomrData 4', key, value);
          formData.append(key, value as string | Blob);
        }
        console.log('Testing FomrData 5', formData);
      });
      console.log('Testing FomrData', formData);

      let response;
      if (!entityId) {
        response = await fetchApi('/publication/category/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/publication/category/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditPublicationCategorySuccess());
        dispatch(fetchPublicationCategoryList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPublicationCategoryFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPublicationCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePublicationCategory = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglecategory',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePublicationCategoryStart());
      const response = await fetchApi(`/publication/category/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSinglePublicationCategorySuccess(response.categoryData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePublicationCategoryFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePublicationCategoryFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const publicationSlice = createSlice({
  name: 'publication',
  initialState,
  reducers: {
    fetchPublicationCategoryListStart(state) {
      state.publicationCategoryList.loading = true;
      state.publicationCategoryList.error = null;
    },
    fetchPublicationCategoryListSuccess(state, action) {
      state.publicationCategoryList.loading = false;
      const { data, totalCount } = action.payload;
      state.publicationCategoryList.data = data;
      state.publicationCategoryList.pagination.totalCount = totalCount;
      state.publicationCategoryList.error = null;
    },
    fetchPublicationCategoryListFailure(state, action) {
      state.publicationCategoryList.loading = false;
      state.publicationCategoryList.error = action.payload;
    },
    fetchPublicationCategoryLoading(state, action) {
      state.publicationCategoryList.loading = action.payload;
    },
    fetchSinglePublicationCategoryStart(state) {
      state.singlePublicationCategoryState.loading = true;
      state.singlePublicationCategoryState.error = null;
    },
    fetchSinglePublicationCategorySuccess(state, action) {
      state.singlePublicationCategoryState.loading = false;
      state.singlePublicationCategoryState.data = action.payload;
      state.singlePublicationCategoryState.error = null;
    },
    fetchSinglePublicationCategoryFailure(state, action) {
      state.singlePublicationCategoryState.loading = false;
      state.singlePublicationCategoryState.error = action.payload;
    },
    addEditPublicationCategoryStart(state) {
      state.singlePublicationCategoryState.loading = true;
      state.singlePublicationCategoryState.error = null;
    },
    addEditPublicationCategorySuccess(state) {
      state.singlePublicationCategoryState.loading = false;
      state.singlePublicationCategoryState.error = null;
    },
    addEditPublicationCategoryFailure(state, action) {
      state.singlePublicationCategoryState.loading = false;
      state.singlePublicationCategoryState.error = action.payload;
    },
    setPublicationCategoryData(state, action) {
      state.singlePublicationCategoryState.data = action.payload;
    },
    updatePublicationCategoryData(state, action) {
      const oldData = state.singlePublicationCategoryState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePublicationCategoryState.data = newData;
      } else {
        state.singlePublicationCategoryState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPublicationCategoryListFailure,
  fetchPublicationCategoryListStart,
  fetchPublicationCategoryListSuccess,
  fetchPublicationCategoryLoading,
  fetchSinglePublicationCategoryFailure,
  fetchSinglePublicationCategoryStart,
  fetchSinglePublicationCategorySuccess,
  addEditPublicationCategoryFailure,
  addEditPublicationCategoryStart,
  addEditPublicationCategorySuccess,
  setPublicationCategoryData,
  updatePublicationCategoryData
} = publicationSlice.actions;
export default publicationSlice.reducer;
