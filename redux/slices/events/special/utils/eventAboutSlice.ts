import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IEventAbout = BaseModel & {
  name?: string;
  sequence?: number;
  sideImage?: string;
  active?: string;
  eventId?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  description?: {
    en?: string;
    hi?: string;
  };
  subTitle?: {
    en?: string;
    hi?: string;
  };
  quotes?: {
    en?: string;
    hi?: string;
  };
  imageAlignment?: string;
  isCenterAligned?: string;
  position?: string;
};

const initialState = {
  aboutEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventAbout[]>,
  singleAboutEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventAbout | null>
};

export const addEditEventAboutList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'about-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        specialAboutEvents: {
          singleAboutEventState: { data }
        }
      } = getState();

      dispatch(addEditAboutEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        sideImage: data.sideImage,
        title: data.title ? JSON.stringify(data.title) : undefined,
        description: data.description
          ? JSON.stringify(data.description)
          : undefined,
        subTitle: data.subTitle ? JSON.stringify(data.subTitle) : undefined,
        quotes: data.quotes ? JSON.stringify(data.quotes) : undefined,
        imageAlignment: data.imageAlignment,
        isCenterAligned: data.isCenterAligned,
        position: data.position
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/about-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/about-events/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditAboutEventListSuccess());
        dispatch(fetchAboutEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditAboutEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSilderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchAboutEventList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    eventId?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'special-event/fetchAboutEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchAboutEventListStart());

      const response = await fetchApi(
        `/about-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchAboutEventListSuccess({
              data: response.aboutEventList,
              totalCount: response.totalAboutEvents
            })
          );
        } else {
          dispatch(fetchAboutEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchAboutEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleAboutEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSingleAboutEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleAboutEventListStart());
      const response = await fetchApi(`/about-events/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleAboutEventListSuccess(response.aboutEventData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleAboutEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleAboutEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const aboutEventSlice = createSlice({
  name: 'aboutEvents',
  initialState,
  reducers: {
    setAboutEventListData(state, action) {
      state.singleAboutEventState.data = action.payload;
    },
    updateAboutEventListData(state, action) {
      const oldData = state.singleAboutEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleAboutEventState.data = newData;
      } else {
        state.singleAboutEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditAboutEventListStart(state) {
      state.singleAboutEventState.loading = true;
      state.singleAboutEventState.error = null;
    },
    addEditAboutEventListSuccess(state) {
      state.singleAboutEventState.loading = false;
      state.singleAboutEventState.error = null;
    },
    addEditSilderEventListFailure(state, action) {
      state.singleAboutEventState.loading = false;
      state.singleAboutEventState.error = action.payload;
    },

    //list event

    fetchAboutEventListStart(state) {
      state.aboutEventList.loading = true;
      state.aboutEventList.error = null;
    },
    fetchAboutEventListSuccess(state, action) {
      state.aboutEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.aboutEventList.data = data;
      state.aboutEventList.pagination.totalCount = totalCount;
      state.aboutEventList.error = null;
    },
    fetchAboutEventListFailure(state, action) {
      state.aboutEventList.loading = false;
      state.aboutEventList.error = action.payload;
    },
    fetchSingleAboutEventListStart(state) {
      state.singleAboutEventState.loading = true;
      state.singleAboutEventState.error = null;
    },
    fetchSingleAboutEventListSuccess(state, action) {
      state.singleAboutEventState.loading = false;
      state.singleAboutEventState.data = action.payload;
      state.singleAboutEventState.error = null;
    },
    fetchSingleAboutEventListFailure(state, action) {
      state.singleAboutEventState.loading = false;
      state.singleAboutEventState.error = action.payload;
    },
    fetchAboutEventExportLoading(state, action) {
      state.aboutEventList.loading = action.payload;
    }
  }
});

export const {
  setAboutEventListData,
  updateAboutEventListData,
  addEditAboutEventListStart,
  addEditAboutEventListSuccess,
  addEditSilderEventListFailure,
  fetchAboutEventListStart,
  fetchAboutEventListSuccess,
  fetchAboutEventListFailure,
  fetchAboutEventExportLoading,
  fetchSingleAboutEventListStart,
  fetchSingleAboutEventListSuccess,
  fetchSingleAboutEventListFailure
} = aboutEventSlice.actions;
export default aboutEventSlice.reducer;
