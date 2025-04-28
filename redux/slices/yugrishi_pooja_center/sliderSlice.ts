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

export type IIconSliders = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  icon_image?: File[] | string;
  title?: {
    en?: string;
    hi?: string;
  };
};

export type IActivitySliders = BaseModel & {
  name?: string;
  sequence?: number;
  active?: boolean;
  activity_image?: File[] | string;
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
  } as BaseState<IHeroSliders | null>,

  iconSlidersList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IIconSliders[]>,
  singleIconSlidersState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IIconSliders | null>,

  activitySlidersList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IActivitySliders[]>,
  singleActivitySlidersState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IActivitySliders | null>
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
        response = await fetchApi('/yugrishi-pooja/slider/hero/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/slider/hero/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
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

      const response = await fetchApi(
        `/yugrishi-pooja/slider/hero/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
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
      const response = await fetchApi(
        `/yugrishi-pooja/slider/hero/get/${entityId}`,
        {
          method: 'GET'
        }
      );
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

// Icon

export const addEditIconSlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        sliders: {
          singleIconSlidersState: { data }
        }
      } = getState();

      dispatch(addEditIconSlidersListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        active: data.active,
        icon_image: data.icon_image,
        title: data.title ? JSON.stringify(data.title) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/slider/icon/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/slider/icon/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditIconSlidersListSuccess());
        dispatch(fetchIconSlidersList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditIconSlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditIconSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchIconSlidersList = createAsyncThunk<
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
  'pooja/fetchIconSlidersList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchIconSlidersListStart());

      const response = await fetchApi(
        `/yugrishi-pooja/slider/icon/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchIconSlidersListSuccess({
              data: response.SliderIconList,
              totalCount: response.totalIconSlider
            })
          );
        } else {
          dispatch(fetchIconExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchIconSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleIconSlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'pooja/fetchSingleIconSliders',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleIconSlidersListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/slider/icon/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(fetchSingleIconSlidersListSuccess(response.SliderIconData));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleIconSlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleIconSlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditActivitySlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/addEditList',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        sliders: {
          singleActivitySlidersState: { data }
        }
      } = getState();

      dispatch(addEditActivitySlidersListStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      const formData = new FormData();
      const reqData: any = {
        name: data.name,
        sequence: data.sequence,
        active: data.active,
        activity_image: data.activity_image,
        title: data.title ? JSON.stringify(data.title) : undefined
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/yugrishi-pooja/slider/activity/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(
          `/yugrishi-pooja/slider/activity/update/${entityId}`,
          {
            method: 'PUT',
            body: formData
          }
        );
      }

      if (response?.success) {
        dispatch(addEditActivitySlidersListSuccess());
        dispatch(fetchActivitySlidersList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditActivitySlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditActivitySlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchActivitySlidersList = createAsyncThunk<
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
  'news/fetchActivitySlidersList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData } =
        input || {};

      dispatch(fetchActivitySlidersListStart());

      const response = await fetchApi(
        `/yugrishi-pooja/slider/activity/all?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );
      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchActivitySlidersListSuccess({
              data: response.SliderActivityList,
              totalCount: response.totalActivitySlider
            })
          );
        } else {
          dispatch(fetchActivityExportLoading(false));
        }
        // Always return the response data
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchActivitySlidersListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchSingleActivitySlidersList = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'news/fetchSingleActivitySliders',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchSingleActivitySlidersListStart());
      const response = await fetchApi(
        `/yugrishi-pooja/slider/activity/get/${entityId}`,
        {
          method: 'GET'
        }
      );
      if (response?.success) {
        dispatch(
          fetchSingleActivitySlidersListSuccess(response.SliderActivityData)
        );
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleActivitySlidersListFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleActivitySlidersListFailure(errorMsg));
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
    },

    setIconSlidersListData(state, action) {
      state.singleIconSlidersState.data = action.payload;
    },
    addEditIconSlidersListStart(state) {
      state.singleIconSlidersState.loading = true;
      state.singleIconSlidersState.error = null;
    },
    addEditIconSlidersListSuccess(state) {
      state.singleIconSlidersState.loading = false;
      state.singleIconSlidersState.error = null;
    },
    addEditIconSlidersListFailure(state, action) {
      state.singleIconSlidersState.loading = false;
      state.singleIconSlidersState.error = action.payload;
    },
    fetchIconSlidersListStart(state) {
      state.iconSlidersList.loading = true;
      state.iconSlidersList.error = null;
    },
    fetchIconSlidersListSuccess(state, action) {
      state.iconSlidersList.loading = false;
      const { data, totalCount } = action.payload;
      state.iconSlidersList.data = data;
      state.iconSlidersList.pagination.totalCount = totalCount;
      state.iconSlidersList.error = null;
    },
    fetchIconSlidersListFailure(state, action) {
      state.iconSlidersList.loading = false;
      state.iconSlidersList.error = action.payload;
    },
    fetchSingleIconSlidersListStart(state) {
      state.singleIconSlidersState.loading = true;
      state.singleIconSlidersState.error = null;
    },
    fetchSingleIconSlidersListSuccess(state, action) {
      state.singleIconSlidersState.loading = false;
      state.singleIconSlidersState.data = action.payload;
      state.singleIconSlidersState.error = null;
    },
    fetchSingleIconSlidersListFailure(state, action) {
      state.singleIconSlidersState.loading = false;
      state.singleIconSlidersState.error = action.payload;
    },
    fetchIconExportLoading(state, action) {
      state.iconSlidersList.loading = action.payload;
    },
    updateIconSlidersListData(state, action) {
      const oldData = state.singleIconSlidersState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleIconSlidersState.data = newData;
      } else {
        state.singleIconSlidersState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },

    setActivitySlidersListData(state, action) {
      state.singleActivitySlidersState.data = action.payload;
    },
    addEditActivitySlidersListStart(state) {
      state.singleActivitySlidersState.loading = true;
      state.singleActivitySlidersState.error = null;
    },
    addEditActivitySlidersListSuccess(state) {
      state.singleActivitySlidersState.loading = false;
      state.singleActivitySlidersState.error = null;
    },
    addEditActivitySlidersListFailure(state, action) {
      state.singleActivitySlidersState.loading = false;
      state.singleActivitySlidersState.error = action.payload;
    },
    fetchActivitySlidersListStart(state) {
      state.activitySlidersList.loading = true;
      state.activitySlidersList.error = null;
    },
    fetchActivitySlidersListSuccess(state, action) {
      state.activitySlidersList.loading = false;
      const { data, totalCount } = action.payload;
      state.activitySlidersList.data = data;
      state.activitySlidersList.pagination.totalCount = totalCount;
      state.activitySlidersList.error = null;
    },
    fetchActivitySlidersListFailure(state, action) {
      state.activitySlidersList.loading = false;
      state.activitySlidersList.error = action.payload;
    },
    fetchSingleActivitySlidersListStart(state) {
      state.singleActivitySlidersState.loading = true;
      state.singleActivitySlidersState.error = null;
    },
    fetchSingleActivitySlidersListSuccess(state, action) {
      state.singleActivitySlidersState.loading = false;
      state.singleActivitySlidersState.data = action.payload;
      state.singleActivitySlidersState.error = null;
    },
    fetchSingleActivitySlidersListFailure(state, action) {
      state.singleActivitySlidersState.loading = false;
      state.singleActivitySlidersState.error = action.payload;
    },
    fetchActivityExportLoading(state, action) {
      state.activitySlidersList.loading = action.payload;
    },
    updateActivitySlidersListData(state, action) {
      const oldData = state.singleActivitySlidersState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleActivitySlidersState.data = newData;
      } else {
        state.singleActivitySlidersState.data = {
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
  fetchHeroExportLoading,

  setIconSlidersListData,
  addEditIconSlidersListStart,
  addEditIconSlidersListSuccess,
  updateIconSlidersListData,
  addEditIconSlidersListFailure,
  fetchIconSlidersListStart,
  fetchIconSlidersListSuccess,
  fetchIconSlidersListFailure,
  fetchSingleIconSlidersListStart,
  fetchSingleIconSlidersListSuccess,
  fetchSingleIconSlidersListFailure,
  fetchIconExportLoading,

  setActivitySlidersListData,
  addEditActivitySlidersListStart,
  addEditActivitySlidersListSuccess,
  updateActivitySlidersListData,
  addEditActivitySlidersListFailure,
  fetchActivitySlidersListStart,
  fetchActivitySlidersListSuccess,
  fetchActivitySlidersListFailure,
  fetchSingleActivitySlidersListStart,
  fetchSingleActivitySlidersListSuccess,
  fetchSingleActivitySlidersListFailure,
  fetchActivityExportLoading
} = heroSlidersSlice.actions;
export default heroSlidersSlice.reducer;
