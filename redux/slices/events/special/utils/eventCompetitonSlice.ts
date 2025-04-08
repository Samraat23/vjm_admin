import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type ISpecialCompetition = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean | string;
  eventId?: string;
  title?: {
    en?: string;
    hi?: string;
  };
  desciption?: {
    en?: string;
    hi?: string;
  };
  mainSection?: {
    iconImage?: string;
    title?: {
      en?: string;
      hi?: string;
    };
    serialNo?: number;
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
    link?: string;
    buttonTextColor?: string;
    buttonBgColor?: string;
    competitionImage?: string;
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
  } as PaginationState<ISpecialCompetition[]>,
  singleCompetitionEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<ISpecialCompetition | null>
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
        specialCompetitionEvent: {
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
        eventId: data.eventId,
        sequence: data.sequence,
        active: data.active,
        title: data.title ? JSON.stringify(data.title) : undefined,
        desciption: data.desciption
          ? JSON.stringify(data.desciption)
          : undefined,
        mainSection: {
          iconImage: data?.mainSection?.iconImage,
          title: data?.mainSection?.title
            ? JSON.stringify(data.mainSection.title)
            : undefined,
          serialNo: data?.mainSection?.serialNo,
          competitonTitle: data?.mainSection?.competitonTitle
            ? JSON.stringify(data.mainSection.competitonTitle)
            : undefined,
          competitonDesciption: data?.mainSection?.competitonDesciption
            ? JSON.stringify(data.mainSection.competitonDesciption)
            : undefined,
          topic: data?.mainSection?.topic
            ? JSON.stringify(data.mainSection.topic)
            : undefined,
          topicDesciption: data?.mainSection?.topicDesciption
            ? JSON.stringify(data.mainSection.topicDesciption)
            : undefined,
          buttonText: data?.mainSection?.buttonText
            ? JSON.stringify(data.mainSection.buttonText)
            : undefined,
          link: data?.mainSection?.link,
          buttonTextColor: data?.mainSection?.buttonTextColor,
          buttonBgColor: data?.mainSection?.buttonBgColor,
          competitionImage: data?.mainSection?.competitionImage
        }
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/special-competiton/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/special-competiton/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditCompetitionEventListSuccess());
        dispatch(fetchCompetitionEventList());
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
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'special-event/fetchCompetitionEventList',
  async (input, { dispatch, rejectWithValue }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchCompetitionEventListStart());

      const response = await fetchApi(
        `/special-competiton/all?page=${page || 1}&limit=${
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
      const response = await fetchApi(`/special-competiton/get/${entityId}`, {
        method: 'GET'
      });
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

const competitionEventSlice = createSlice({
  name: 'competitionEvents',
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
} = competitionEventSlice.actions;

export default competitionEventSlice.reducer;
