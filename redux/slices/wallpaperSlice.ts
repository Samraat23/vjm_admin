import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';

export type IWallpaper = BaseModel & {
  _id?: string;
  thumbnail_image?: File[];
  payment_type?: string;
  category?: string;
  files?: File[];
};

const initialState = {
  wallpaperListState: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IWallpaper[]>,
  singleWallpaperState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWallpaper | null>,
  currentWallpaperState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IWallpaper | null>
};

export const fetchWallpaperList = createAsyncThunk<
  any,
  { page?: number; pageSize?: number; department?: string } | void,
  { state: RootState }
>(
  'wallpaper/fetchWallList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      const { page, pageSize } = input || {};
      dispatch(fetchWallpaperStart());
      const response = await fetchApi(`/wallpapers`, { method: 'GET' });

      if (response?.success) {
        dispatch(
          fetchWallpaperListSuccess({
            data: response.wallpaper,
            totalCount: response.totalCount
          })
        );
      } else {
        throw new Error('No Status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something went Wrong !!';
      dispatch(fetchWallpaperFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditWallpaper = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'wallpaper/add',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        wallpaper: {
          singleWallpaperState: { data }
        }
      } = getState();

      dispatch(addEditWallpaperStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      let formData = new FormData();

      const reqData: any = {
        payment_type: data.payment_type
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          if (key === 'image' && Array.isArray(value)) {
            value.forEach((file: File) => {
              formData.append(`thumbnail_image`, file);
            });
          } else {
            formData.append(key, value as string | Blob);
          }
        }
      });

      let response;

      if (!entityId) {
        response = await fetchApi('/wallpaper/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/wallpaper/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditWallpaperSuccess());
        dispatch(fetchWallpaperList());
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something went wrong!!';
        dispatch(addEditWallpaperFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditWallpaperFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const wallpaperSlice = createSlice({
  name: 'wallpaper',
  initialState,
  reducers: {
    fetchWallpaperStart(state) {
      state.wallpaperListState.loading = true;
      state.wallpaperListState.error = null;
    },
    fetchWallpaperListSuccess(state, action) {
      state.wallpaperListState.loading = false;
      const { data, totalCount } = action.payload;
      state.wallpaperListState.data = data;
      state.wallpaperListState.pagination.totalCount = totalCount;
      state.wallpaperListState.error = null;
    },
    fetchWallpaperFailure(state, action) {
      (state.wallpaperListState.loading = false),
        (state.wallpaperListState.error = action.payload);
    },
    setWallpaperData(state, action) {
      state.singleWallpaperState.data = action.payload;
    },
    updateWallpaperData(state, action) {
      const oldData = state.singleWallpaperState.data;
      state.singleWallpaperState.data = { ...oldData, ...action.payload };
    },
    addEditWallpaperStart(state) {
      state.singleWallpaperState.loading = true;
      state.singleWallpaperState.error = null;
    },
    addEditWallpaperSuccess(state) {
      state.singleWallpaperState.loading = false;
      state.singleWallpaperState.error = null;
    },
    addEditWallpaperFailure(state, action) {
      state.singleWallpaperState.loading = false;
      state.singleWallpaperState.error = action.payload;
    }
  }
});

export const {
  fetchWallpaperFailure,
  fetchWallpaperListSuccess,
  fetchWallpaperStart,
  updateWallpaperData,
  addEditWallpaperFailure,
  addEditWallpaperStart,
  addEditWallpaperSuccess,
  setWallpaperData
} = wallpaperSlice.actions;

export default wallpaperSlice.reducer;
