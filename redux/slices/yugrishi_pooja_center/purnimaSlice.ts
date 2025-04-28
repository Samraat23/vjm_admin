import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { IPoojaList } from './poojaListSlice';

export type IPoojaPurnima = BaseModel & {
  name?: string;
  sequence?: number;
  pooja?: IPoojaList;
  date?: Date;
  content?: {
    title: {
      en: string;
      hi: string;
    };
    date: {
      en: string;
      hi: string;
    };
    time: {
      en: string;
      hi: string;
    };
    vrat: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
};

const initialState = {
  poojaPurnimaList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 0,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaPurnima[]>,
  singlePoojaPurnimaListState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IPoojaPurnima | null>
};

export const fetchPoojaPurnimaList = createAsyncThunk<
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
  'pooja/fetchPoojaPurnimaList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaPurnimaListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/purnima/all?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaPurnimaListSuccess({
              data: response.purnimaList,
              totalCount: response.totalPurnimaList
            })
          );
        } else {
          dispatch(fetchPoojaPurnimaListLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaPurnimaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaPurnimaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaPurnimaList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaPurnima: {
          singlePoojaPurnimaListState: { data }
        }
      } = getState();

      dispatch(addEditPoojaPurnimaListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();

      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        date: data.date && new Date(data.date).getTime(),
        pooja: data.pooja && data.pooja?._id,
        content: data.content ? JSON.stringify(data.content) : undefined,
        active: data.active
      };

      Object.entries(reqData)?.forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/purnima/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/purnima/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditPoojaPurnimaListSuccess());
        dispatch(fetchPoojaPurnimaList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaPurnimaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaPurnimaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaPurnimaList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglepoojapurnimalist',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaPurnimaListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/purnima/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSinglePoojaPurnimaListSuccess(response.YugrishipurnimaData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaPurnimaListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaPurnimaListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaPurnimaSlice = createSlice({
  name: 'poojaPurnimaList',
  initialState,
  reducers: {
    fetchPoojaPurnimaListStart(state) {
      state.poojaPurnimaList.loading = true;
      state.poojaPurnimaList.error = null;
    },
    fetchPoojaPurnimaListSuccess(state, action) {
      state.poojaPurnimaList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaPurnimaList.data = data;
      state.poojaPurnimaList.pagination.totalCount = totalCount;
      state.poojaPurnimaList.error = null;
    },
    fetchPoojaPurnimaListFailure(state, action) {
      state.poojaPurnimaList.loading = false;
      state.poojaPurnimaList.error = action.payload;
    },
    fetchPoojaPurnimaListLoading(state, action) {
      state.poojaPurnimaList.loading = action.payload;
    },
    fetchSinglePoojaPurnimaListStart(state) {
      state.singlePoojaPurnimaListState.loading = true;
      state.singlePoojaPurnimaListState.error = null;
    },
    fetchSinglePoojaPurnimaListSuccess(state, action) {
      state.singlePoojaPurnimaListState.loading = false;
      state.singlePoojaPurnimaListState.data = action.payload;
      state.singlePoojaPurnimaListState.error = null;
    },
    fetchSinglePoojaPurnimaListFailure(state, action) {
      state.singlePoojaPurnimaListState.loading = false;
      state.singlePoojaPurnimaListState.error = action.payload;
    },
    addEditPoojaPurnimaListStart(state) {
      state.singlePoojaPurnimaListState.loading = true;
      state.singlePoojaPurnimaListState.error = null;
    },
    addEditPoojaPurnimaListSuccess(state) {
      state.singlePoojaPurnimaListState.loading = false;
      state.singlePoojaPurnimaListState.error = null;
    },
    addEditPoojaPurnimaListFailure(state, action) {
      state.singlePoojaPurnimaListState.loading = false;
      state.singlePoojaPurnimaListState.error = action.payload;
    },
    setPoojaPurnimaListData(state, action) {
      state.singlePoojaPurnimaListState.data = action.payload;
    },
    updatePoojaPurnimaListData(state, action) {
      const oldData = state.singlePoojaPurnimaListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaPurnimaListState.data = newData;
      } else {
        state.singlePoojaPurnimaListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaPurnimaListStart,
  fetchPoojaPurnimaListSuccess,
  fetchPoojaPurnimaListFailure,
  fetchPoojaPurnimaListLoading,
  addEditPoojaPurnimaListStart,
  addEditPoojaPurnimaListSuccess,
  addEditPoojaPurnimaListFailure,
  setPoojaPurnimaListData,
  updatePoojaPurnimaListData,
  fetchSinglePoojaPurnimaListStart,
  fetchSinglePoojaPurnimaListSuccess,
  fetchSinglePoojaPurnimaListFailure
} = poojaPurnimaSlice.actions;
export default poojaPurnimaSlice.reducer;
