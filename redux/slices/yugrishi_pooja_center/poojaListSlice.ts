import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { IPoojaCategory } from './categorySlice';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { IPoojaMainItem, IPoojaSubItem } from './itemSlice';

export type IPoojaList = BaseModel & {
  title?: string;
  slug?: string;
  shortDescription?: string;
  sequence?: number;
  categories?: IPoojaCategory;
  mainItems?: IPoojaMainItem[];
  subItems?: IPoojaSubItem[];
  metaTitle?: string;
  metaKeywords?: string;
  metaDescription?: string;
  customCode?: string;
  seoImage?: string;
  active?: boolean;
  desk_banner_image?: string | File;
  mob_banner_image?: string | File;
  thumbnail_image?: string | File;
  web?: {
    title: {
      en: string;
      hi: string;
    };
    shortDescription: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    cardShortDescription: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
  app?: {
    title: {
      en: string;
      hi: string;
    };
    shortDescription: {
      en: string;
      hi: string;
    };
    description: {
      en: string;
      hi: string;
    };
    cardShortDescription: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
};

export type IPoojaFAQList = BaseModel & {
  regards?: string;
  pooja?: IPoojaList;
  sequence?: number;
  faq?: {
    question: {
      en: string;
      hi: string;
    };
    answer: {
      en: string;
      hi: string;
    };
  };
  active?: boolean;
};

const initialState = {
  poojaList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 0,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaList[]>,
  singlePoojaListState: {
    data: null,
    addEditLoading: null,
    loading: null,
    error: null
  } as BaseState<IPoojaList | null>,
  poojaFAQList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 0,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaFAQList[]>,
  singlePoojaFAQListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaFAQList | null>
};

export const fetchPoojaList = createAsyncThunk<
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
  'pooja/fetchPoojaList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/list/all?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaListSuccess({
              data: response.poojaList,
              totalCount: response.totalPoojaList
            })
          );
        } else {
          dispatch(fetchPoojaListLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaList: {
          singlePoojaListState: { data }
        }
      } = getState();

      dispatch(addEditPoojaListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();

      const reqData: any = {
        title: data.title,
        slug: data.slug,
        shortDescription: data.shortDescription,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        metaKeywords: data.metaKeywords,
        customCode: data.customCode,
        seoImage: data.seoImage,
        sequence: data.sequence,
        desk_banner_image: data.desk_banner_image,
        mob_banner_image: data.mob_banner_image,
        thumbnail_image: data.thumbnail_image,
        categories: data?.categories ? data?.categories?._id : '',
        mainItems: data?.mainItems
          ? data?.mainItems?.map((item) => item._id)
          : [],
        subItems: data?.subItems ? data?.subItems?.map((item) => item._id) : [],
        app: data.app ? JSON.stringify(data.app) : undefined,
        web: data.web ? JSON.stringify(data.web) : undefined,
        active: data.active
      };

      Object.entries(reqData)?.forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/list/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/yugrishi-pooja/list/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditPoojaListSuccess());
        dispatch(fetchPoojaList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglepoojalist',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaListStart());
      const response = await fetchApi(`/yugrishi-pooja/list/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSinglePoojaListSuccess(response.YugrishiPoojaData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPoojaFAQList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    entityId?: string;
    field?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'pooja/fetchPoojaFAQList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, entityId, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaFAQListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/list/faq/all/${entityId}?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaFAQListSuccess({
              data: response.poojaSpecificFAQList,
              totalCount: response.totalPoojaFaq
            })
          );
        } else {
          dispatch(fetchPoojaFAQListLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaFAQListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addPoojaFAQList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaFAQList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaList: {
          singlePoojaFAQListState: { data }
        }
      } = getState();

      dispatch(addPoojaFAQListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // const formData = new FormData();

      const reqData: any = {
        regards: data.regards,
        sequence: data.sequence,
        faq: data.faq ? JSON.stringify(data.faq) : undefined,
        active: data.active
      };

      // Object.entries(reqData)?.forEach(([key, value]) => {
      //   if (value !== undefined && value !== null) {
      //     formData.append(key, value as string | Blob);
      //   }
      // });

      let response = await fetchApi(
        `/yugrishi-pooja/list/faq/create/${entityId}`,
        {
          method: 'POST',
          body: reqData
        }
      );

      if (response?.success) {
        dispatch(addPoojaFAQListSuccess());
        if (entityId) {
          dispatch(fetchPoojaFAQList({ entityId }));
        }
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addPoojaFAQListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addPoojaFAQListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const editPoojaFAQList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/updatePoojaFAQList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaList: {
          singlePoojaFAQListState: { data }
        }
      } = getState();

      dispatch(editPoojaFAQListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // const formData = new FormData();

      const faqId = data?._id;

      const reqData: any = {
        regards: data.regards,
        sequence: data.sequence,
        faq: data.faq ? JSON.stringify(data.faq) : undefined,
        active: data.active
      };

      let response = await fetchApi(
        `/yugrishi-pooja/list/faq/update/${faqId}`,
        {
          method: 'PUT',
          body: reqData
        }
      );

      if (response?.success) {
        dispatch(editPoojaFAQListSuccess());
        if (entityId) {
          dispatch(fetchPoojaFAQList({ entityId }));
        }
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(editPoojaFAQListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(editPoojaFAQListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaFAQList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglepoojafaqlist',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaFAQListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/list/faq/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSinglePoojaFAQListSuccess(response.YugrishiPoojaFAQData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaFAQListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaFAQListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaListSlice = createSlice({
  name: 'poojaList',
  initialState,
  reducers: {
    fetchPoojaListStart(state) {
      state.poojaList.loading = true;
      state.poojaList.error = null;
    },
    fetchPoojaListSuccess(state, action) {
      state.poojaList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaList.data = data;
      state.poojaList.pagination.totalCount = totalCount;
      state.poojaList.error = null;
    },
    fetchPoojaListFailure(state, action) {
      state.poojaList.loading = false;
      state.poojaList.error = action.payload;
    },
    fetchPoojaListLoading(state, action) {
      state.poojaList.loading = action.payload;
    },
    fetchSinglePoojaListStart(state) {
      state.singlePoojaListState.loading = true;
      state.singlePoojaListState.error = null;
    },
    fetchSinglePoojaListSuccess(state, action) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.data = action.payload;
      state.singlePoojaListState.error = null;
    },
    fetchSinglePoojaListFailure(state, action) {
      state.singlePoojaListState.loading = false;
      state.singlePoojaListState.error = action.payload;
    },
    addEditPoojaListStart(state) {
      state.singlePoojaListState.addEditLoading = true;
      state.singlePoojaListState.error = null;
    },
    addEditPoojaListSuccess(state) {
      state.singlePoojaListState.addEditLoading = false;
      state.singlePoojaListState.error = null;
    },
    addEditPoojaListFailure(state, action) {
      state.singlePoojaListState.addEditLoading = false;
      state.singlePoojaListState.error = action.payload;
    },
    setPoojaListData(state, action) {
      state.singlePoojaListState.data = action.payload;
    },
    updatePoojaListData(state, action) {
      const oldData = state.singlePoojaListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaListState.data = newData;
      } else {
        state.singlePoojaListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    fetchPoojaFAQListStart(state) {
      state.poojaFAQList.loading = true;
      state.poojaFAQList.error = null;
    },
    fetchPoojaFAQListSuccess(state, action) {
      state.poojaFAQList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaFAQList.data = data;
      state.poojaFAQList.pagination.totalCount = totalCount;
      state.poojaFAQList.error = null;
    },
    fetchPoojaFAQListFailure(state, action) {
      state.poojaFAQList.loading = false;
      state.poojaFAQList.error = action.payload;
    },
    fetchPoojaFAQListLoading(state, action) {
      state.poojaFAQList.loading = action.payload;
    },
    fetchSinglePoojaFAQListStart(state) {
      state.singlePoojaFAQListState.loading = true;
      state.singlePoojaFAQListState.error = null;
    },
    fetchSinglePoojaFAQListSuccess(state, action) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.data = action.payload;
      state.singlePoojaFAQListState.error = null;
    },
    fetchSinglePoojaFAQListFailure(state, action) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.error = action.payload;
    },
    addPoojaFAQListStart(state) {
      state.singlePoojaFAQListState.loading = true;
      state.singlePoojaFAQListState.error = null;
    },
    addPoojaFAQListSuccess(state) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.error = null;
    },
    addPoojaFAQListFailure(state, action) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.error = action.payload;
    },
    editPoojaFAQListStart(state) {
      state.singlePoojaFAQListState.loading = true;
      state.singlePoojaFAQListState.error = null;
    },
    editPoojaFAQListSuccess(state) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.error = null;
    },
    editPoojaFAQListFailure(state, action) {
      state.singlePoojaFAQListState.loading = false;
      state.singlePoojaFAQListState.error = action.payload;
    },
    setPoojaFAQListData(state, action) {
      state.singlePoojaFAQListState.data = action.payload;
    },
    updatePoojaFAQListData(state, action) {
      const oldData = state.singlePoojaFAQListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaFAQListState.data = newData;
      } else {
        state.singlePoojaFAQListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaListStart,
  fetchPoojaListSuccess,
  fetchPoojaListFailure,
  fetchPoojaListLoading,
  addEditPoojaListStart,
  addEditPoojaListSuccess,
  addEditPoojaListFailure,
  setPoojaListData,
  updatePoojaListData,
  fetchSinglePoojaListStart,
  fetchSinglePoojaListSuccess,
  fetchSinglePoojaListFailure,
  fetchPoojaFAQListStart,
  fetchPoojaFAQListSuccess,
  fetchPoojaFAQListFailure,
  fetchPoojaFAQListLoading,
  addPoojaFAQListStart,
  addPoojaFAQListSuccess,
  addPoojaFAQListFailure,
  editPoojaFAQListStart,
  editPoojaFAQListSuccess,
  editPoojaFAQListFailure,
  setPoojaFAQListData,
  updatePoojaFAQListData,
  fetchSinglePoojaFAQListStart,
  fetchSinglePoojaFAQListSuccess,
  fetchSinglePoojaFAQListFailure
} = poojaListSlice.actions;
export default poojaListSlice.reducer;
