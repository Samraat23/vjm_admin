import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { uploadAWSFile } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type ISpecialJoin = BaseModel & {
  name?: string;
  type?: string;
  value?: string | File;
  description?: {
    en?: string;
    hi?: string;
  };
  eventId?: string;
  buttionStatus?: boolean;
  buttionTitle?: {
    en?: string;
    hi?: string;
  };
  buttonColor?: string;
  buttonText?: string;
};

const initialState = {
  specialWhyJoinState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<ISpecialJoin | null>
};

export const addEditWhyJoin = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/join',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        specialWhyJoin: {
          specialWhyJoinState: { data }
        }
      } = getState();

      dispatch(addEditSpecialWhyJoinStart());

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
        type: clonedData.type,
        value: clonedData.value,
        eventId: clonedData.eventId,
        buttionStatus: clonedData.buttionStatus,
        buttonColor: clonedData.buttonColor,
        buttonText: clonedData.buttonText,
        description: data.description
          ? JSON.stringify(data.description)
          : undefined,
        buttionTitle: data.buttionTitle
          ? JSON.stringify(data.buttionTitle)
          : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(`/why-join/create-or-update/${eventId}`, {
        method: 'POST',
        body: formData
      });
      if (response?.success) {
        dispatch(addEditSpecialWhyJoinSuccess());
        // dispatch(setSpecialWhyJoinData(null));
        // dispatch(fetchSpecialWhyJoin(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditSpecialWhyJoinSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditSpecialWhyJoinFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSpecialWhyJoin = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'special-event/fetchSpecialWhyJoin',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSpecialWhyJoinStart());

      const response = await fetchApi(`/why-join/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSpecialWhyJoinSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSpecialWhyJoinFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSpecialWhyJoinFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const specialJoinSlice = createSlice({
  name: 'specialJoin',
  initialState,
  reducers: {
    fetchSpecialWhyJoinStart(state) {
      (state.specialWhyJoinState.loading = true),
        (state.specialWhyJoinState.loading = null);
    },
    fetchSpecialWhyJoinSuccess(state, action) {
      state.specialWhyJoinState.loading = false;
      state.specialWhyJoinState.data = action.payload;
      state.specialWhyJoinState.error = null;
    },
    fetchSpecialWhyJoinFailure(state, action) {
      (state.specialWhyJoinState.loading = false),
        (state.specialWhyJoinState.data = action.payload);
      state.specialWhyJoinState.error = null;
    },
    setSpecialWhyJoinData(state, action) {
      state.specialWhyJoinState.data = action.payload;
    },
    updateSpecialWhyJoinData(state, action) {
      const oldData = state.specialWhyJoinState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.specialWhyJoinState.data = newData;
      } else {
        state.specialWhyJoinState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditSpecialWhyJoinStart(state) {
      state.specialWhyJoinState.loading = true;
      state.specialWhyJoinState.addEditLoading = true;
      state.specialWhyJoinState.error = null;
    },
    addEditSpecialWhyJoinSuccess(state) {
      state.specialWhyJoinState.loading = false;
      state.specialWhyJoinState.addEditLoading = false;
      state.specialWhyJoinState.error = null;
    },
    addEditSpecialWhyJoinFailure(state, action) {
      state.specialWhyJoinState.loading = false;
      state.specialWhyJoinState.loading = false;
      state.specialWhyJoinState.error = action.payload;
    }
  }
});

export const {
  addEditSpecialWhyJoinFailure,
  addEditSpecialWhyJoinStart,
  addEditSpecialWhyJoinSuccess,
  fetchSpecialWhyJoinFailure,
  fetchSpecialWhyJoinStart,
  fetchSpecialWhyJoinSuccess,
  setSpecialWhyJoinData,
  updateSpecialWhyJoinData
} = specialJoinSlice.actions;

export default specialJoinSlice.reducer;
