import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { RootState } from '@/redux/store';

export type IPoojaMainItem = BaseModel & {
  name?: string;
  subType?: string;
  price?: number;
  active?: boolean;
  content?: {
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
  };
};

export type IPoojaSubItem = BaseModel & {
  name?: string;
  mainItems?: IPoojaMainItem[];
  price?: number;
  active?: boolean;
  content?: {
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
  };
};

const initialState = {
  poojaMainItemsList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaMainItem[]>,
  singlePoojaMainItemState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaMainItem | null>,
  poojaSubItemsList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaSubItem[]>,
  singlePoojaSubItemState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaSubItem | null>
};

// Yugrishi Pooja Main Item Section
export const fetchPoojaMainItemList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    subType?: string;
    field?: string;
    active?: boolean | string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'pooja/fetchPoojaMainItemList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subType } =
        input || {};
      dispatch(fetchPoojaMainItemListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/items/main/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }&subType=${subType || ''}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaMainItemListSuccess({
              data: response.poojaMainItemsList,
              totalCount: response.totalPoojaMainItems
            })
          );
        } else {
          dispatch(fetchPoojaItemLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaMainItemListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaMainItems = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaMainItem',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaItem: {
          singlePoojaMainItemState: { data }
        }
      } = getState();

      dispatch(addEditPoojaMainItemStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const reqData: any = {
        name: data.name,
        subType: data.subType,
        price: data.price,
        content: data.content ? JSON.stringify(data.content) : undefined,
        active: data.active
      };

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/items/main/create', {
          method: 'POST',
          body: reqData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/items/main/update/${entityId}`,
          {
            method: 'PUT',
            body: reqData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditPoojaMainItemSuccess());
        dispatch(fetchPoojaMainItemList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaMainItemFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaMainItemFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaMainItem = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglemainitem',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaMainItemStart());
      const response = await fetchApi(
        `/yugrishi-pooja/items/main/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSinglePoojaMainItemSuccess(response.poojaMainItemData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaMainItemFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaMainItemFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Yugrishi Pooja Sub Item Section
export const fetchPoojaSubItemList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: boolean;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'pooja/fetchPoojaSubItemList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaSubItemListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/items/sub/all?page=${page}&limit=${pageSize}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaSubItemListSuccess({
              data: response.poojaSubItemsList,
              totalCount: response.totalPoojaSubItems
            })
          );
        } else {
          dispatch(fetchPoojaItemLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaSubItemListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchPoojaSubItemListBasedOnSelectedMainItems = createAsyncThunk<
  any,
  {
    keyword?: string;
    field?: string;
    active?: boolean;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'pooja/fetchPoojaSubItemListBasedOnMainItem',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { keyword, field, active, exportData } = input || {};

      const {
        poojaList: {
          singlePoojaListState: { data }
        }
      } = getState();

      let mainItemIds = null;

      if (data?.mainItems) {
        mainItemIds = data?.mainItems?.map((mainItem) => mainItem?._id);
      }
      dispatch(fetchPoojaSubItemListBasedMainItemStart());
      const reqData = {
        mainItems: mainItemIds
      };

      const response = await fetchApi(
        `/yugrishi-pooja/items/sub/main-items?field=${field || ''}&text=${
          keyword || ''
        }&active=${active || ''}&exportData=${exportData || false}`,
        {
          method: 'POST',
          body: reqData
        }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaSubItemListBasedMainItemSuccess({
              data: response.poojaSubItemsList,
              totalCount: response.totalPoojaSubItems
            })
          );
        } else {
          dispatch(fetchPoojaItemLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaSubItemListBasedMainItemFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaSubItems = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaSubItem',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaItem: {
          singlePoojaSubItemState: { data }
        }
      } = getState();

      dispatch(addEditPoojaSubItemStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // const formData = new FormData();

      const reqData: any = {
        name: data.name,
        mainItems: data.mainItems
          ? data?.mainItems?.map((mainItem) => mainItem?._id)
          : [],
        price: data.price,
        content: data.content ? JSON.stringify(data.content) : undefined,
        active: data.active
      };

      // Object.entries(reqData)?.forEach(([key, value]) => {
      //     if (value !== undefined && value !== null) {
      //         formData.append(key, value as string | Blob)
      //     }
      // })

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/items/sub/create', {
          method: 'POST',
          body: reqData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/items/sub/update/${entityId}`,
          {
            method: 'PUT',
            body: reqData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditPoojaSubItemSuccess());
        dispatch(fetchPoojaSubItemList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaSubItemFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaSubItemFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaSubItem = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglesubitem',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaSubItemStart());
      const response = await fetchApi(
        `/yugrishi-pooja/items/sub/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSinglePoojaSubItemSuccess(response.poojaSubItemData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaSubItemFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaSubItemFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaItemSlice = createSlice({
  name: 'poojaItem',
  initialState,
  reducers: {
    fetchPoojaMainItemListStart(state) {
      state.poojaMainItemsList.loading = true;
      state.poojaMainItemsList.error = null;
    },
    fetchPoojaMainItemListSuccess(state, action) {
      state.poojaMainItemsList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaMainItemsList.data = data;
      state.poojaMainItemsList.pagination.totalCount = totalCount;
      state.poojaMainItemsList.error = null;
    },
    fetchPoojaMainItemListFailure(state, action) {
      state.poojaMainItemsList.loading = false;
      state.poojaMainItemsList.error = action.payload;
    },
    fetchPoojaItemLoading(state, action) {
      state.poojaMainItemsList.loading = action.payload;
    },
    fetchSinglePoojaMainItemStart(state) {
      state.singlePoojaMainItemState.loading = true;
      state.singlePoojaMainItemState.error = null;
    },
    fetchSinglePoojaMainItemSuccess(state, action) {
      state.singlePoojaMainItemState.loading = false;
      state.singlePoojaMainItemState.data = action.payload;
      state.singlePoojaMainItemState.error = null;
    },
    fetchSinglePoojaMainItemFailure(state, action) {
      state.singlePoojaMainItemState.loading = false;
      state.singlePoojaMainItemState.error = action.payload;
    },
    addEditPoojaMainItemStart(state) {
      state.singlePoojaMainItemState.loading = true;
      state.singlePoojaMainItemState.error = null;
    },
    addEditPoojaMainItemSuccess(state) {
      state.singlePoojaMainItemState.loading = false;
      state.singlePoojaMainItemState.error = null;
    },
    addEditPoojaMainItemFailure(state, action) {
      state.singlePoojaMainItemState.loading = false;
      state.singlePoojaMainItemState.error = action.payload;
    },
    setPoojaMainItemData(state, action) {
      state.singlePoojaMainItemState.data = action.payload;
    },
    updatePoojaMainItemData(state, action) {
      const oldData = state.singlePoojaMainItemState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaMainItemState.data = newData;
      } else {
        state.singlePoojaMainItemState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    fetchPoojaSubItemListStart(state) {
      state.poojaSubItemsList.loading = true;
      state.poojaSubItemsList.error = null;
    },
    fetchPoojaSubItemListSuccess(state, action) {
      state.poojaSubItemsList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaSubItemsList.data = data;
      state.poojaSubItemsList.pagination.totalCount = totalCount;
      state.poojaSubItemsList.error = null;
    },
    fetchPoojaSubItemListFailure(state, action) {
      state.poojaSubItemsList.loading = false;
      state.poojaSubItemsList.error = action.payload;
    },
    fetchPoojaSubItemListBasedMainItemStart(state) {
      state.poojaSubItemsList.loading = true;
      state.poojaSubItemsList.error = null;
    },
    fetchPoojaSubItemListBasedMainItemSuccess(state, action) {
      state.poojaSubItemsList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaSubItemsList.data = data;
      state.poojaSubItemsList.pagination.totalCount = totalCount;
      state.poojaSubItemsList.error = null;
    },
    fetchPoojaSubItemListBasedMainItemFailure(state, action) {
      state.poojaSubItemsList.loading = false;
      state.poojaSubItemsList.error = action.payload;
    },
    fetchSinglePoojaSubItemStart(state) {
      state.singlePoojaSubItemState.loading = true;
      state.singlePoojaSubItemState.error = null;
    },
    fetchSinglePoojaSubItemSuccess(state, action) {
      state.singlePoojaSubItemState.loading = false;
      state.singlePoojaSubItemState.data = action.payload;
      state.singlePoojaSubItemState.error = null;
    },
    fetchSinglePoojaSubItemFailure(state, action) {
      state.singlePoojaSubItemState.loading = false;
      state.singlePoojaSubItemState.error = action.payload;
    },
    addEditPoojaSubItemStart(state) {
      state.singlePoojaSubItemState.loading = true;
      state.singlePoojaSubItemState.error = null;
    },
    addEditPoojaSubItemSuccess(state) {
      state.singlePoojaSubItemState.loading = false;
      state.singlePoojaSubItemState.error = null;
    },
    addEditPoojaSubItemFailure(state, action) {
      state.singlePoojaSubItemState.loading = false;
      state.singlePoojaSubItemState.error = action.payload;
    },
    setPoojaSubItemData(state, action) {
      state.singlePoojaSubItemState.data = action.payload;
    },
    updatePoojaSubItemData(state, action) {
      const oldData = state.singlePoojaSubItemState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaSubItemState.data = newData;
      } else {
        state.singlePoojaSubItemState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaMainItemListStart,
  fetchPoojaMainItemListSuccess,
  fetchPoojaMainItemListFailure,
  addEditPoojaMainItemStart,
  addEditPoojaMainItemSuccess,
  addEditPoojaMainItemFailure,
  setPoojaMainItemData,
  updatePoojaMainItemData,
  fetchSinglePoojaMainItemStart,
  fetchSinglePoojaMainItemSuccess,
  fetchSinglePoojaMainItemFailure,
  fetchPoojaItemLoading,
  fetchPoojaSubItemListStart,
  fetchPoojaSubItemListSuccess,
  fetchPoojaSubItemListFailure,
  fetchPoojaSubItemListBasedMainItemStart,
  fetchPoojaSubItemListBasedMainItemSuccess,
  fetchPoojaSubItemListBasedMainItemFailure,
  addEditPoojaSubItemStart,
  addEditPoojaSubItemSuccess,
  addEditPoojaSubItemFailure,
  setPoojaSubItemData,
  updatePoojaSubItemData,
  fetchSinglePoojaSubItemStart,
  fetchSinglePoojaSubItemSuccess,
  fetchSinglePoojaSubItemFailure
} = poojaItemSlice.actions;
export default poojaItemSlice.reducer;
