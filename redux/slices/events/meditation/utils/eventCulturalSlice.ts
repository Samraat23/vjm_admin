import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IMeditationCultural = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  eventId?: string;
  culturalImage?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    fullDescription?: {
      en?: string;
      hi?: string;
    };
  };
};

const initialState = {
  culturalEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMeditationCultural[]>,
  singleCulturalEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMeditationCultural | null>
};

export const addEditEventCulturalList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'cultural-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationCultural: {
          singleCulturalEventState: { data }
        }
      } = getState();

      dispatch(addEditCulturalEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        active: data.active,
        eventId: data.eventId,
        culturalImage: data.culturalImage,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-cultural/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/meditation-cultural/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditCulturalEventListSuccess());
        dispatch(fetchCulturalEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditCulturalEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditCulturalEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCulturalEventList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    eventId?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'special-event/fetchCulturalEventList',
  async (input, { dispatch, rejectWithValue }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchCulturalEventListStart());

      const response = await fetchApi(
        `/meditation-cultural/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchCulturalEventListSuccess({
              data: response.culturalList,
              totalCount: response.totalCulturals
            })
          );
        } else {
          dispatch(fetchCulturalEventExportLoading(false));
        }
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchCulturalEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleCulturalEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSingleCulturalEvent',
  async (entityId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchSingleCulturalEventListStart());
      const response = await fetchApi(`/meditation-cultural/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleCulturalEventListSuccess(response.culturalData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleCulturalEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleCulturalEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationCulturalEventSlice = createSlice({
  name: 'meditationCultural',
  initialState,
  reducers: {
    setCulturalEventListData(state, action) {
      state.singleCulturalEventState.data = action.payload;
    },
    updateCulturalEventListData(state, action) {
      const oldData = state.singleCulturalEventState.data;

      console.log('The oldData value is:', oldData);
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleCulturalEventState.data = newData;
      } else {
        state.singleCulturalEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },

    addEditCulturalEventListStart(state) {
      state.singleCulturalEventState.loading = true;
      state.singleCulturalEventState.error = null;
    },
    addEditCulturalEventListSuccess(state) {
      state.singleCulturalEventState.loading = false;
      state.singleCulturalEventState.error = null;
    },
    addEditCulturalEventListFailure(state, action) {
      state.singleCulturalEventState.loading = false;
      state.singleCulturalEventState.error = action.payload;
    },

    fetchCulturalEventListStart(state) {
      state.culturalEventList.loading = true;
      state.culturalEventList.error = null;
    },
    fetchCulturalEventListSuccess(state, action) {
      state.culturalEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.culturalEventList.data = data;
      state.culturalEventList.pagination.totalCount = totalCount;
      state.culturalEventList.error = null;
    },
    fetchCulturalEventListFailure(state, action) {
      state.culturalEventList.loading = false;
      state.culturalEventList.error = action.payload;
    },
    fetchSingleCulturalEventListStart(state) {
      state.singleCulturalEventState.loading = true;
      state.singleCulturalEventState.error = null;
    },
    fetchSingleCulturalEventListSuccess(state, action) {
      state.singleCulturalEventState.loading = false;
      state.singleCulturalEventState.data = action.payload;
      state.singleCulturalEventState.error = null;
    },
    fetchSingleCulturalEventListFailure(state, action) {
      state.singleCulturalEventState.loading = false;
      state.singleCulturalEventState.error = action.payload;
    },
    fetchCulturalEventExportLoading(state, action) {
      state.culturalEventList.loading = action.payload;
    }
  }
});

export const {
  setCulturalEventListData,
  updateCulturalEventListData,
  addEditCulturalEventListStart,
  addEditCulturalEventListSuccess,
  addEditCulturalEventListFailure,
  fetchCulturalEventListStart,
  fetchCulturalEventListSuccess,
  fetchCulturalEventListFailure,
  fetchCulturalEventExportLoading,
  fetchSingleCulturalEventListStart,
  fetchSingleCulturalEventListSuccess,
  fetchSingleCulturalEventListFailure
} = meditationCulturalEventSlice.actions;

export default meditationCulturalEventSlice.reducer;
