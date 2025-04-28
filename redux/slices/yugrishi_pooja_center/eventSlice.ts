import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { IPoojaList } from './poojaListSlice';

export type IPoojaEvent = BaseModel & {
  title?: string;
  sequence?: number;
  pooja?: IPoojaList;
  dateTime?: Date;
  active?: boolean;
  desk_banner_image?: string | File;
  mob_banner_image?: string | File;
  thumbnail_image?: string | File;
  content?: {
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
    location: {
      en: string;
      hi: string;
    };
    active: boolean;
  };
};

const initialState = {
  poojaEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 0,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IPoojaEvent[]>,
  singlePoojaEventListState: {
    data: null,
    addEditLoading: null,
    loading: null,
    error: null
  } as BaseState<IPoojaEvent | null>
};

export const fetchPoojaEventList = createAsyncThunk<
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
  'pooja/fetchPoojaEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};
      dispatch(fetchPoojaEventListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/event/all?page=${page || 1}&limit=${
          pageSize || 10
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchPoojaEventListSuccess({
              data: response.poojaEventList,
              totalCount: response.totalPoojaEvents
            })
          );
        } else {
          dispatch(fetchPoojaEventListLoading(false));
        }

        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchPoojaEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditPoojaEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addPoojaEventList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        poojaEventList: {
          singlePoojaEventListState: { data }
        }
      } = getState();

      dispatch(addEditPoojaEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();

      const reqData: any = {
        title: data.title,
        sequence: data.sequence,
        dateTime: data.dateTime && new Date(data.dateTime).getTime(),
        pooja: data.pooja && data.pooja?._id,
        desk_banner_image: data.desk_banner_image,
        mob_banner_image: data.mob_banner_image,
        thumbnail_image: data.thumbnail_image,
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
        response = await fetchApi('/yugrishi-pooja/event/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/yugrishi-pooja/event/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditPoojaEventListSuccess());
        dispatch(fetchPoojaEventList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditPoojaEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditPoojaEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSinglePoojaEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'category/getsinglepoojaeventlist',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSinglePoojaEventListStart());
      const response = await fetchApi(`/yugrishi-pooja/event/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSinglePoojaEventListSuccess(response.poojaEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSinglePoojaEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSinglePoojaEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const poojaEventSlice = createSlice({
  name: 'poojaEventList',
  initialState,
  reducers: {
    fetchPoojaEventListStart(state) {
      state.poojaEventList.loading = true;
      state.poojaEventList.error = null;
    },
    fetchPoojaEventListSuccess(state, action) {
      state.poojaEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.poojaEventList.data = data;
      state.poojaEventList.pagination.totalCount = totalCount;
      state.poojaEventList.error = null;
    },
    fetchPoojaEventListFailure(state, action) {
      state.poojaEventList.loading = false;
      state.poojaEventList.error = action.payload;
    },
    fetchPoojaEventListLoading(state, action) {
      state.poojaEventList.loading = action.payload;
    },
    fetchSinglePoojaEventListStart(state) {
      state.singlePoojaEventListState.loading = true;
      state.singlePoojaEventListState.error = null;
    },
    fetchSinglePoojaEventListSuccess(state, action) {
      state.singlePoojaEventListState.loading = false;
      state.singlePoojaEventListState.data = action.payload;
      state.singlePoojaEventListState.error = null;
    },
    fetchSinglePoojaEventListFailure(state, action) {
      state.singlePoojaEventListState.loading = false;
      state.singlePoojaEventListState.error = action.payload;
    },
    addEditPoojaEventListStart(state) {
      state.singlePoojaEventListState.addEditLoading = true;
      state.singlePoojaEventListState.error = null;
    },
    addEditPoojaEventListSuccess(state) {
      state.singlePoojaEventListState.addEditLoading = false;
      state.singlePoojaEventListState.error = null;
    },
    addEditPoojaEventListFailure(state, action) {
      state.singlePoojaEventListState.addEditLoading = false;
      state.singlePoojaEventListState.error = action.payload;
    },
    setPoojaEventListData(state, action) {
      state.singlePoojaEventListState.data = action.payload;
    },
    updatePoojaEventListData(state, action) {
      const oldData = state.singlePoojaEventListState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };

        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singlePoojaEventListState.data = newData;
      } else {
        state.singlePoojaEventListState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  fetchPoojaEventListStart,
  fetchPoojaEventListSuccess,
  fetchPoojaEventListFailure,
  fetchPoojaEventListLoading,
  addEditPoojaEventListStart,
  addEditPoojaEventListSuccess,
  addEditPoojaEventListFailure,
  setPoojaEventListData,
  updatePoojaEventListData,
  fetchSinglePoojaEventListStart,
  fetchSinglePoojaEventListSuccess,
  fetchSinglePoojaEventListFailure
} = poojaEventSlice.actions;
export default poojaEventSlice.reducer;
