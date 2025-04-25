import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { date } from 'zod';

export type IHeaderEvent = BaseModel & {
  title?: {
    en?: string;
    hi?: string;
  };
  sequence?: number;
  active?: boolean;
  parent?: boolean;
  sectionId?: [];
  parentId?: [];
  eventId?: string;
  button?: boolean;
  buttonTextColor?: string;
  buttonBgColor?: string;
  buttonText?: {
    en?: string;
    hi?: string;
  };
  Link?: string;
};

const initialState = {
  headerEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IHeaderEvent[]>,
  singleHeaderEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IHeaderEvent | null>
};

export const addEditHeaderEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'header/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationHeaderEvents: {
          singleHeaderEventState: { data }
        }
      } = getState();

      dispatch(addEditHeaderEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        sequence: data.sequence,
        parent: data.parent,
        sectionId: data.sectionId,
        parentId: data.parentId,
        buttonTextColor: data.buttonTextColor,
        eventId: data.eventId,
        active: data.active,
        Link: data.Link,
        buttonText: data.buttonText
          ? JSON.stringify(data.buttonText)
          : undefined,
        button: data.button,
        buttonBgColor: data.buttonBgColor
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-header/header/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/meditation-header/header/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditHeaderEventListSuccess());
        dispatch(fetchHeaderEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditHeaderEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditHeaderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchHeaderEventList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    exportData?: boolean;
    eventId?: string;
  } | void,
  { state: RootState }
>(
  'header/fetchHeaderEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchHeaderEventListStart());

      const response = await fetchApi(
        `/meditation-header/header/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchHeaderEventListSuccess({
              data: response.HeaderList,
              totalCount: response.totalHeaders
            })
          );
        } else {
          dispatch(fetchHeaderEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchHeaderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleHeaderEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'header/fetchSingleHeaderEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleHeaderEventListStart());
      const response = await fetchApi(
        `/meditation-header/header/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      console.log('response.HeaderData', response.HeaderData);
      if (response?.success) {
        dispatch(fetchSingleHeaderEventListSuccess(response.HeaderData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleHeaderEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleHeaderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const headerEventSlice = createSlice({
  name: 'headerEvents',
  initialState,
  reducers: {
    setHeaderEventListData(state, action) {
      state.singleHeaderEventState.data = action.payload;
    },
    updateHeaderEventListData(state, action) {
      const oldData = state.singleHeaderEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleHeaderEventState.data = newData;
      } else {
        state.singleHeaderEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditHeaderEventListStart(state) {
      state.singleHeaderEventState.loading = true;
      state.singleHeaderEventState.error = null;
    },
    addEditHeaderEventListSuccess(state) {
      state.singleHeaderEventState.loading = false;
      state.singleHeaderEventState.error = null;
    },
    addEditHeaderEventListFailure(state, action) {
      state.singleHeaderEventState.loading = false;
      state.singleHeaderEventState.error = action.payload;
    },
    fetchHeaderEventListStart(state) {
      state.headerEventList.loading = true;
      state.headerEventList.error = null;
    },
    fetchHeaderEventListSuccess(state, action) {
      state.headerEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.headerEventList.data = data;
      state.headerEventList.pagination.totalCount = totalCount;
      state.headerEventList.error = null;
    },
    fetchHeaderEventListFailure(state, action) {
      state.headerEventList.loading = false;
      state.headerEventList.error = action.payload;
    },
    fetchSingleHeaderEventListStart(state) {
      state.singleHeaderEventState.loading = true;
      state.singleHeaderEventState.error = null;
    },
    fetchSingleHeaderEventListSuccess(state, action) {
      state.singleHeaderEventState.loading = false;
      state.singleHeaderEventState.data = action.payload;
      state.singleHeaderEventState.error = null;
    },
    fetchSingleHeaderEventListFailure(state, action) {
      state.singleHeaderEventState.loading = false;
      state.singleHeaderEventState.error = action.payload;
    },
    fetchHeaderEventExportLoading(state, action) {
      state.headerEventList.loading = action.payload;
    }
  }
});

export const {
  setHeaderEventListData,
  updateHeaderEventListData,
  addEditHeaderEventListStart,
  addEditHeaderEventListSuccess,
  addEditHeaderEventListFailure,
  fetchHeaderEventListStart,
  fetchHeaderEventListSuccess,
  fetchHeaderEventListFailure,
  fetchSingleHeaderEventListStart,
  fetchSingleHeaderEventListSuccess,
  fetchSingleHeaderEventListFailure,
  fetchHeaderEventExportLoading
} = headerEventSlice.actions;
export default headerEventSlice.reducer;
