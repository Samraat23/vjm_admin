import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IMeditationCompetition = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  eventId?: string;
  iconImage?: string;
  competitionImage?: string;
  buttonStatus?: boolean;
  links?: string;
  content?: {
    title?: {
      en?: string;
      hi?: string;
    };
    competitonTitle?: {
      en?: string;
      hi?: string;
    };
    competitonDesciption?: {
      en?: string;
      hi?: string;
    };
    topic?: {
      en?: string;
      hi?: string;
    };
    topicDesciption?: {
      en?: string;
      hi?: string;
    };
    buttonText?: {
      en?: string;
      hi?: string;
    };
  };
};

const initialState = {
  competitionEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMeditationCompetition[]>,
  singleCompetitionEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IMeditationCompetition | null>
};

export const addEditEventCompetitionList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'competition-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationCompetition: {
          singleCompetitionEventState: { data }
        }
      } = getState();

      dispatch(addEditCompetitionEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        active: data.active,
        eventId: data.eventId,
        iconImage: data.iconImage,
        competitionImage: data.competitionImage,
        links: data.links,
        buttonStatus: data.buttonStatus,
        content: data.content ? JSON.stringify(data.content) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-competition/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/meditation-competition/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditCompetitionEventListSuccess());
        dispatch(fetchCompetitionEventList({ eventId: data.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditCompetitionEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditCompetitionEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchCompetitionEventList = createAsyncThunk<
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
  'special-event/fetchCompetitionEventList',
  async (input, { dispatch, rejectWithValue }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchCompetitionEventListStart());

      const response = await fetchApi(
        `/meditation-competition/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchCompetitionEventListSuccess({
              data: response.competitionList,
              totalCount: response.totalCompetitions
            })
          );
        } else {
          dispatch(fetchCompetitionEventExportLoading(false));
        }
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchCompetitionEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleCompetitionEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSingleCompetitionEvent',
  async (entityId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchSingleCompetitionEventListStart());
      const response = await fetchApi(
        `/meditation-competition/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleCompetitionEventListSuccess(response.competitionData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleCompetitionEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleCompetitionEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationCompetitionEventSlice = createSlice({
  name: 'meditationCompetition',
  initialState,
  reducers: {
    setCompetitionEventListData(state, action) {
      state.singleCompetitionEventState.data = action.payload;
    },
    updateCompetitionEventListData(state, action) {
      const oldData = state.singleCompetitionEventState.data;

      console.log('The oldData value is:', oldData);
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleCompetitionEventState.data = newData;
      } else {
        state.singleCompetitionEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },

    addEditCompetitionEventListStart(state) {
      state.singleCompetitionEventState.loading = true;
      state.singleCompetitionEventState.error = null;
    },
    addEditCompetitionEventListSuccess(state) {
      state.singleCompetitionEventState.loading = false;
      state.singleCompetitionEventState.error = null;
    },
    addEditCompetitionEventListFailure(state, action) {
      state.singleCompetitionEventState.loading = false;
      state.singleCompetitionEventState.error = action.payload;
    },

    fetchCompetitionEventListStart(state) {
      state.competitionEventList.loading = true;
      state.competitionEventList.error = null;
    },
    fetchCompetitionEventListSuccess(state, action) {
      state.competitionEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.competitionEventList.data = data;
      state.competitionEventList.pagination.totalCount = totalCount;
      state.competitionEventList.error = null;
    },
    fetchCompetitionEventListFailure(state, action) {
      state.competitionEventList.loading = false;
      state.competitionEventList.error = action.payload;
    },
    fetchSingleCompetitionEventListStart(state) {
      state.singleCompetitionEventState.loading = true;
      state.singleCompetitionEventState.error = null;
    },
    fetchSingleCompetitionEventListSuccess(state, action) {
      state.singleCompetitionEventState.loading = false;
      state.singleCompetitionEventState.data = action.payload;
      state.singleCompetitionEventState.error = null;
    },
    fetchSingleCompetitionEventListFailure(state, action) {
      state.singleCompetitionEventState.loading = false;
      state.singleCompetitionEventState.error = action.payload;
    },
    fetchCompetitionEventExportLoading(state, action) {
      state.competitionEventList.loading = action.payload;
    }
  }
});

export const {
  setCompetitionEventListData,
  updateCompetitionEventListData,
  addEditCompetitionEventListStart,
  addEditCompetitionEventListSuccess,
  addEditCompetitionEventListFailure,
  fetchCompetitionEventListStart,
  fetchCompetitionEventListSuccess,
  fetchCompetitionEventListFailure,
  fetchCompetitionEventExportLoading,
  fetchSingleCompetitionEventListStart,
  fetchSingleCompetitionEventListSuccess,
  fetchSingleCompetitionEventListFailure
} = meditationCompetitionEventSlice.actions;

export default meditationCompetitionEventSlice.reducer;
