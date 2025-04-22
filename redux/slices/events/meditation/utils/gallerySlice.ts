import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { uploadAWSFile } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep, values } from 'lodash';

export type IEventGallery = BaseModel & {
  name?: string;
  sequence?: number;
  type?: string;
  value?: string | File;
  galleryImage?: string;
  eventId?: string;
};

const initialState = {
  galleryEventList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEventGallery[]>,
  singleGalleryEventState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEventGallery | null>
};

//add or edit gallery slice
export const addEditEventGalleryList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'gallery-event/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        mediatationGalleryEvents: {
          singleGalleryEventState: { data }
        }
      } = getState();

      dispatch(addEditGalleryEventListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const clonedData = cloneDeep(data);

      if (clonedData.type === 'image' && clonedData?.value instanceof File) {
        const updatedUrl = await uploadAWSFile(clonedData.value);
        clonedData.value = updatedUrl;
      }

      const formData = new FormData();
      const reqData: any = {
        name: clonedData.name,
        eventId: clonedData.eventId,
        sequence: clonedData.sequence,
        active: clonedData.active,
        type: clonedData.type,
        value: clonedData.value,
        galleryImage: clonedData.galleryImage
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-gallery-events/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/meditation-gallery-events/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }
      if (response?.success) {
        dispatch(addEditGalleryEventListSuccess());
        dispatch(fetchGalleryEventList({ eventId: data?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditGalleryEventListSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSilderEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchGalleryEventList = createAsyncThunk<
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
  'gallery-events/fetchGalleryEventList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchGalleryEventListStart());

      const response = await fetchApi(
        `/meditation-gallery-events/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchGalleryEventListSuccess({
              data: response.galleryList,
              totalCount: response.totalGalleries
            })
          );
        } else {
          dispatch(fetchGalleryEventExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchGalleryEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

//single fetch galley event slice
export const fetchSingleGalleryEventList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'gallery-events/fetchSingleGalleryEvent',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleGalleryEventListStart());
      const response = await fetchApi(
        `/meditation-gallery-events/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSingleGalleryEventListSuccess(response.galleryData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleGalleryEventListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleGalleryEventListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const galleryEventSlice = createSlice({
  name: 'galleryEvents',
  initialState,
  reducers: {
    setGalleryEventListData(state, action) {
      state.singleGalleryEventState.data = action.payload;
    },
    updateGalleryEventListData(state, action) {
      const oldData = state.singleGalleryEventState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleGalleryEventState.data = newData;
      } else {
        state.singleGalleryEventState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditGalleryEventListStart(state) {
      state.singleGalleryEventState.loading = true;
      state.singleGalleryEventState.error = null;
    },
    addEditGalleryEventListSuccess(state) {
      state.singleGalleryEventState.loading = false;
      state.singleGalleryEventState.error = null;
    },
    addEditSilderEventListFailure(state, action) {
      state.singleGalleryEventState.loading = false;
      state.singleGalleryEventState.error = action.payload;
    },

    //list event

    fetchGalleryEventListStart(state) {
      state.galleryEventList.loading = true;
      state.galleryEventList.error = null;
    },
    fetchGalleryEventListSuccess(state, action) {
      state.galleryEventList.loading = false;
      const { data, totalCount } = action.payload;
      state.galleryEventList.data = data;
      state.galleryEventList.pagination.totalCount = totalCount;
      state.galleryEventList.error = null;
    },
    fetchGalleryEventListFailure(state, action) {
      state.galleryEventList.loading = false;
      state.galleryEventList.error = action.payload;
    },
    fetchSingleGalleryEventListStart(state) {
      state.singleGalleryEventState.loading = true;
      state.singleGalleryEventState.error = null;
    },
    fetchSingleGalleryEventListSuccess(state, action) {
      state.singleGalleryEventState.loading = false;
      state.singleGalleryEventState.data = action.payload;
      state.singleGalleryEventState.error = null;
    },
    fetchSingleGalleryEventListFailure(state, action) {
      state.singleGalleryEventState.loading = false;
      state.singleGalleryEventState.error = action.payload;
    },
    fetchGalleryEventExportLoading(state, action) {
      state.galleryEventList.loading = action.payload;
    }
  }
});

export const {
  setGalleryEventListData,
  updateGalleryEventListData,
  addEditGalleryEventListStart,
  addEditGalleryEventListSuccess,
  addEditSilderEventListFailure,
  fetchGalleryEventListStart,
  fetchGalleryEventListSuccess,
  fetchGalleryEventListFailure,
  fetchGalleryEventExportLoading,
  fetchSingleGalleryEventListStart,
  fetchSingleGalleryEventListSuccess,
  fetchSingleGalleryEventListFailure
} = galleryEventSlice.actions;
export default galleryEventSlice.reducer;
