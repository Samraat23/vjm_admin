import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { uploadAWSFile } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IEventSubGallery = BaseModel & {
  name?: string;
  type?: string;
  value?: string;
  sequence?: number;
  galleryImage?: string;
  eventId?: string;
  subEventId?: string;
  active?: string;
};

const initialState = {
  eventSubGalleryList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventSubGallery[]>,
  singleEventSubGalleryState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventSubGallery | null>
};

export const addEditEventSubGalleryList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'subGallery-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        eventSubGallery: {
          singleEventSubGalleryState: { data }
        }
      } = getState();

      dispatch(addEditEventSubGalleryListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }
      console.log('cloneDeep data', data);
      const clonedData = cloneDeep(data);

      if (clonedData.value && clonedData.type === 'image') {
        const updatedUrl = await uploadAWSFile(clonedData.value);
        clonedData.value = updatedUrl;
      }

      const formData = new FormData();
      const reqData: any = {
        name: clonedData.name,
        subEventId: clonedData.subEventId,
        sequence: clonedData.sequence,
        eventId: clonedData.eventId,
        active: clonedData.active,
        value: clonedData.value,
        type: clonedData.type
      };

      console.log('cloneDeep data 3', reqData);
      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/event-sub-gallery/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/event-sub-gallery/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }
      if (response?.success) {
        dispatch(addEditEventSubGalleryListSuccess());
        dispatch(fetchEventSubGalleryList({ subEventId: data.subEventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditEventSubGalleryListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEventSubGalleryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchEventSubGalleryList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    active?: string;
    subEventId?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'subGallery-event/fetchEventUpcomingList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, subEventId } =
        input || {};

      dispatch(fetchEventSubGalleryListStart());

      const response = await fetchApi(
        `/event-sub-gallery/all/${subEventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchEventSubGalleryListSuccess({
              data: response.monthlyEventSubGalleryList,
              totalCount: response.totalMonthlyEventSubGallery
            })
          );
        } else {
          dispatch(fetchEventSubGalleryExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEventSubGalleryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleEventSubGalleryList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'subGallery-event/fetchSingleEventSubGalleryList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleEventSubGalleryListStart());
      const response = await fetchApi(`/event-sub-gallery/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(
          fetchSingleEventSubGalleryListSuccess(response.eventSubGalleryData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleEventSubGalleryListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleEventSubGalleryListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const eventSubGallerySlice = createSlice({
  name: 'eventSubGallery',
  initialState,
  reducers: {
    setEventSubGalleryListData(state, action) {
      state.singleEventSubGalleryState.data = action.payload;
    },
    updateEventSubGalleryListData(state, action) {
      const oldData = state.singleEventSubGalleryState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleEventSubGalleryState.data = newData;
      } else {
        state.singleEventSubGalleryState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditEventSubGalleryListStart(state) {
      state.singleEventSubGalleryState.loading = true;
      state.singleEventSubGalleryState.error = null;
    },
    addEditEventSubGalleryListSuccess(state) {
      state.singleEventSubGalleryState.loading = false;
      state.singleEventSubGalleryState.error = null;
    },
    addEditEventSubGalleryListFailure(state, action) {
      state.singleEventSubGalleryState.loading = false;
      state.singleEventSubGalleryState.error = action.payload;
    },

    //list event

    fetchEventSubGalleryListStart(state) {
      state.eventSubGalleryList.loading = true;
      state.eventSubGalleryList.error = null;
    },
    fetchEventSubGalleryListSuccess(state, action) {
      state.eventSubGalleryList.loading = false;
      const { data, totalCount } = action.payload;
      state.eventSubGalleryList.data = data;
      state.eventSubGalleryList.pagination.totalCount = totalCount;
      state.eventSubGalleryList.error = null;
    },
    fetchEventSubGalleryListFailure(state, action) {
      state.eventSubGalleryList.loading = false;
      state.eventSubGalleryList.error = action.payload;
    },
    fetchSingleEventSubGalleryListStart(state) {
      state.singleEventSubGalleryState.loading = true;
      state.singleEventSubGalleryState.error = null;
    },
    fetchSingleEventSubGalleryListSuccess(state, action) {
      state.singleEventSubGalleryState.loading = false;
      state.singleEventSubGalleryState.data = action.payload;
      state.singleEventSubGalleryState.error = null;
    },
    fetchSingleEventSubGalleryListFailure(state, action) {
      state.singleEventSubGalleryState.loading = false;
      state.singleEventSubGalleryState.error = action.payload;
    },
    fetchEventSubGalleryExportLoading(state, action) {
      state.eventSubGalleryList.loading = action.payload;
    }
  }
});

export const {
  addEditEventSubGalleryListStart,
  addEditEventSubGalleryListFailure,
  addEditEventSubGalleryListSuccess,
  setEventSubGalleryListData,
  updateEventSubGalleryListData,

  fetchEventSubGalleryListFailure,
  fetchEventSubGalleryListSuccess,
  fetchEventSubGalleryListStart,
  fetchEventSubGalleryExportLoading,
  fetchSingleEventSubGalleryListStart,
  fetchSingleEventSubGalleryListFailure,
  fetchSingleEventSubGalleryListSuccess
} = eventSubGallerySlice.actions;
export default eventSubGallerySlice.reducer;
