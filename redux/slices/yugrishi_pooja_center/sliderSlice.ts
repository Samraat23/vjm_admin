import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export type IHeroSliders = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  banner_image?: File[] | string;
  title?: {
    en?: string;
    hi?: string;
  };
};

const initialState = {
  heroSlidersList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IHeroSliders[]>,
  singleHeroSlidersState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IHeroSliders | null>
};

export const addEditHeroSlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        sliders: {
          singleHeroSlidersState: { data }
        }
      } = getState();

      dispatch(addEditHeroSlidersListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        active: data.active,
        banner_image: data.banner_image,
        title: data.title ? JSON.stringify(data.title) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/pooja/hero/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/pooja/hero/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditHeroSlidersListSuccess());
        dispatch(fetchHeroSlidersList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditHeroSlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditHeroSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchHeroSlidersList = createAsyncThunk<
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
  'news/fetchHeroSlidersList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchHeroSlidersListStart());

      console.log('featcher stores keyword dsearch', field);
      const response = await fetchApi(
        `/pooja/hero/all?page=${page || 1}&limit=${pageSize || 5}&field=${
          field || ''
        }&text=${keyword || ''}&active=${active || ''}&exportData=${
          exportData || false
        }`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchHeroSlidersListSuccess({
              data: response.heroSlidersData,
              totalCount: response.totalCount
            })
          );
        } else {
          dispatch(fetchHeroExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchHeroSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleHeroSlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/fetchSingleHeroSliders',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleHeroSlidersListStart());
      const response = await fetchApi(`/pooja/hero/get/${entityId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchSingleHeroSlidersListSuccess(response.heroSlidersData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleHeroSlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleHeroSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const heroSlidersSlice = createSlice({
  name: 'featuredstories',
  initialState,
  reducers: {
    setHeroSlidersListData(state, action) {
      state.singleHeroSlidersState.data = action.payload;
    },
    addEditHeroSlidersListStart(state) {
      state.singleHeroSlidersState.loading = true;
      state.singleHeroSlidersState.error = null;
    },
    addEditHeroSlidersListSuccess(state) {
      state.singleHeroSlidersState.loading = false;
      state.singleHeroSlidersState.error = null;
    },
    addEditHeroSlidersListFailure(state, action) {
      state.singleHeroSlidersState.loading = false;
      state.singleHeroSlidersState.error = action.payload;
    },
    fetchHeroSlidersListStart(state) {
      state.heroSlidersList.loading = true;
      state.heroSlidersList.error = null;
    },
    fetchHeroSlidersListSuccess(state, action) {
      state.heroSlidersList.loading = false;
      const { data, totalCount } = action.payload;
      state.heroSlidersList.data = data;
      state.heroSlidersList.pagination.totalCount = totalCount;
      state.heroSlidersList.error = null;
    },
    fetchHeroSlidersListFailure(state, action) {
      state.heroSlidersList.loading = false;
      state.heroSlidersList.error = action.payload;
    },
    fetchSingleHeroSlidersListStart(state) {
      state.singleHeroSlidersState.loading = true;
      state.singleHeroSlidersState.error = null;
    },
    fetchSingleHeroSlidersListSuccess(state, action) {
      state.singleHeroSlidersState.loading = false;
      state.singleHeroSlidersState.data = action.payload;
      state.singleHeroSlidersState.error = null;
    },
    fetchSingleHeroSlidersListFailure(state, action) {
      state.singleHeroSlidersState.loading = false;
      state.singleHeroSlidersState.error = action.payload;
    },
    fetchHeroExportLoading(state, action) {
      state.heroSlidersList.loading = action.payload;
    },
    updateHeroSlidersListData(state, action) {
      const oldData = state.singleHeroSlidersState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleHeroSlidersState.data = newData;
      } else {
        state.singleHeroSlidersState.data = {
          ...oldData,
          ...action.payload
        };
      }
    }
  }
});

export const {
  setHeroSlidersListData,
  addEditHeroSlidersListStart,
  addEditHeroSlidersListSuccess,
  updateHeroSlidersListData,
  addEditHeroSlidersListFailure,
  fetchHeroSlidersListStart,
  fetchHeroSlidersListSuccess,
  fetchHeroSlidersListFailure,
  fetchSingleHeroSlidersListStart,
  fetchSingleHeroSlidersListSuccess,
  fetchSingleHeroSlidersListFailure,
  fetchHeroExportLoading
} = heroSlidersSlice.actions;
export default heroSlidersSlice.reducer;
