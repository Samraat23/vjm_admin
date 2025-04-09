import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { date } from 'zod';

export type ISpecialEvent = BaseModel & {
  name?: string;
  slug?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  links?: string;
  sequence?: number;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  active?: boolean;
  startDateTime?: string;
  endDateTime?: string;
  shortDescription?: {
    en?: string;
    hi?: string;
  };
  fullDescription?: {
    en?: string;
    hi?: string;
  };
};

const initialState = {
  specialEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<ISpecialEvent[]>,
  singleSpecialEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISpecialEvent | null>
};

export const addEditSpecialEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        specialEvents: {
          singleSpecialEventState: { data }
        }
      } = getState();

      dispatch(addEditSpecialEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        title: data.title ? JSON.stringify(data.title) : undefined,
        slug: data.slug,
        name: data.name,
        sequence: data.sequence,
        links: data.links,
        metaTitle: data.metaTitle,
        metaDescription: data.metaDescription,
        startDateTime: data.startDateTime,
        endDateTime: data.endDateTime,
        metaKeywords: data.metaKeywords,
        active: data.active,
        shortDescription: data.shortDescription
          ? JSON.stringify(data.shortDescription)
          : undefined,
        fullDescription: data.fullDescription
          ? JSON.stringify(data.fullDescription)
          : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/special-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/special-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditSpecialEventListSuccess());
        dispatch(fetchSpecialEventList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditSpecialEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSpecialEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpecialEventList = createAsyncThunk<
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
  'special-event/fetchSpecialEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchSpecialEventListStart());

      const response = await fetchApi(
        `/special-events/all?page=${page || 1}&limit=${pageSize || 5}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchSpecialEventListSuccess({
              data: response.specialEventList,
              totalCount: response.totalspecialEvents
            })
          );
        } else {
          dispatch(fetchSpecialEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchSpecialEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleSpecialEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSingleSpecialEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleSpecialEventListStart());
      const response = await fetchApi(`/special-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleSpecialEventListSuccess(response.specialEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleSpecialEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleSpecialEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const specialEventSlice = createSlice({
  name: 'specialEvents',
  initialState,
  reducers: {
    setSpecialEventListData(state, action) {
      state.singleSpecialEventState.data = action.payload;
    },
    updateSpecialEventListData(state, action) {
      const oldData = state.singleSpecialEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleSpecialEventState.data = newData;
      } else {
        state.singleSpecialEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSpecialEventListStart(state) {
      state.singleSpecialEventState.loading = true;
      state.singleSpecialEventState.error = null;
    },
    addEditSpecialEventListSuccess(state) {
      state.singleSpecialEventState.loading = false;
      state.singleSpecialEventState.error = null;
    },
    addEditSpecialEventListFailure(state, action) {
      state.singleSpecialEventState.loading = false;
      state.singleSpecialEventState.error = action.payload;
    },
    fetchSpecialEventListStart(state) {
      state.specialEventList.loading = true;
      state.specialEventList.error = null;
    },
    fetchSpecialEventListSuccess(state, action) {
      state.specialEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.specialEventList.data = data;
      state.specialEventList.pagination.totalCount = totalCount;
      state.specialEventList.error = null;
    },
    fetchSpecialEventListFailure(state, action) {
      state.specialEventList.loading = false;
      state.specialEventList.error = action.payload;
    },
    fetchSingleSpecialEventListStart(state) {
      state.singleSpecialEventState.loading = true;
      state.singleSpecialEventState.error = null;
    },
    fetchSingleSpecialEventListSuccess(state, action) {
      state.singleSpecialEventState.loading = false;
      state.singleSpecialEventState.data = action.payload;
      state.singleSpecialEventState.error = null;
    },
    fetchSingleSpecialEventListFailure(state, action) {
      state.singleSpecialEventState.loading = false;
      state.singleSpecialEventState.error = action.payload;
    },
    fetchSpecialEventExportLoading(state, action) {
      state.specialEventList.loading = action.payload;
    }
  }
});

export const {
  setSpecialEventListData,
  updateSpecialEventListData,
  addEditSpecialEventListStart,
  addEditSpecialEventListSuccess,
  addEditSpecialEventListFailure,
  fetchSpecialEventListStart,
  fetchSpecialEventListSuccess,
  fetchSpecialEventListFailure,
  fetchSingleSpecialEventListStart,
  fetchSingleSpecialEventListSuccess,
  fetchSingleSpecialEventListFailure,
  fetchSpecialEventExportLoading
} = specialEventSlice.actions;
export default specialEventSlice.reducer;
