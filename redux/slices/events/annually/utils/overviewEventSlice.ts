import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import {
  processNestedAWSFields,
  uploadAWSFile
} from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IAnnuallyOverview = BaseModel & {
  eventId?: string;
  designState?: {
    design1: boolean;
    design2: boolean;
    design3: boolean;
  };
  design1?: {
    headerSection?: {
      active?: boolean;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    backgroundSection?: {
      type: 'image' | 'color';
      value: File | string;
      scrollCSSId: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
    overviewListSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    }[];
  };
  design2?: {
    headerSection?: {
      active?: boolean;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    backgroundSection?: {
      type: 'image' | 'color';
      value: File | string;
      scrollCSSId: string;
      overlayColorActive?: boolean;
      overlayColor?: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
    };
    overviewSection?: {
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      title: {
        en?: string;
        hi?: string;
      };
      description: {
        en?: string;
        hi?: string;
      };
      buttonLabel: {
        en?: string;
        hi?: string;
      };
    };
    extraDetailListSection?: {
      title?: { en?: string; hi?: string };
      description?: {
        en?: string;
        hi?: string;
      };
      extraDetails: {
        logoImage?: File | string;
        title: { en?: string; hi?: string };
        description: { en?: string; hi?: string };
      }[];
    };
  };
};

const initialState = {
  annuallyOverviewState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IAnnuallyOverview | null>
};

export const addEditMonthlyEvnetConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/config',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        monthlyEventConfig: {
          annuallyOverviewState: { data }
        }
      } = getState();

      dispatch(addEditMonthlyEvnetConfigStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      // Process AWS Fields for Image Uploads
      if (clonedData.overviewSection) {
        clonedData.overviewSection = await processNestedAWSFields(
          clonedData.overviewSection
        );
      }
      if (clonedData.faqSection) {
        clonedData.faqSection = await processNestedAWSFields(
          clonedData.faqSection
        );
      }
      if (clonedData.articleNewsBlogSection) {
        clonedData.articleNewsBlogSection = await processNestedAWSFields(
          clonedData.articleNewsBlogSection
        );
      }
      if (clonedData.socialImpactSection) {
        clonedData.socialImpactSection = await processNestedAWSFields(
          clonedData.socialImpactSection
        );
      }
      if (clonedData.gallerySection) {
        clonedData.gallerySection = await processNestedAWSFields(
          clonedData.gallerySection
        );
      }

      // Process aboutEventMultipleVideoSection
      if (clonedData?.aboutEventMultipleVideoSection?.contentItems?.length) {
        const updatedItems = await Promise.all(
          clonedData?.aboutEventMultipleVideoSection?.contentItems?.map(
            async (item: { type: 'video' | 'image'; value: any }) => {
              if (item?.type === 'image' && item?.value instanceof File) {
                const updatedUrl = await uploadAWSFile(item.value);
                return { ...item, value: updatedUrl };
              }
              return item; // return video items or already-uploaded image URLs as is
            }
          )
        );

        if (clonedData?.aboutEventMultipleVideoSection) {
          clonedData.aboutEventMultipleVideoSection.contentItems = updatedItems;
        }
      }

      const formData = new FormData();
      const reqData: any = {
        timerCountdownSection: clonedData.timerCountdownSection
          ? JSON.stringify(clonedData.timerCountdownSection)
          : JSON.stringify({ active: false }),
        aboutEventMultipleVideoSection:
          clonedData.aboutEventMultipleVideoSection
            ? JSON.stringify(clonedData.aboutEventMultipleVideoSection)
            : JSON.stringify({ active: false }),
        upcomingProgramSection: clonedData.upcomingProgramSection
          ? JSON.stringify(clonedData.upcomingProgramSection)
          : JSON.stringify({ active: false }),
        overviewSection: clonedData.overviewSection
          ? JSON.stringify(clonedData.overviewSection)
          : JSON.stringify({ active: false }),
        commonDetailSection: clonedData.commonDetailSection
          ? JSON.stringify(clonedData.commonDetailSection)
          : JSON.stringify({ active: false }),
        mainVideoSection: clonedData.mainVideoSection
          ? JSON.stringify(clonedData.mainVideoSection)
          : JSON.stringify({ active: false }),
        eventCalendarSection: clonedData.eventCalendarSection
          ? JSON.stringify(clonedData.eventCalendarSection)
          : JSON.stringify({ active: false }),
        upcomingEventSection: clonedData.upcomingEventSection
          ? JSON.stringify(clonedData.upcomingEventSection)
          : JSON.stringify({ active: false }),
        faqSection: clonedData.faqSection
          ? JSON.stringify(clonedData.faqSection)
          : JSON.stringify({ active: false }),
        testimonialSection: clonedData.testimonialSection
          ? JSON.stringify(clonedData.testimonialSection)
          : JSON.stringify({ active: false }),
        articleNewsBlogSection: clonedData.articleNewsBlogSection
          ? JSON.stringify(clonedData.articleNewsBlogSection)
          : JSON.stringify({ active: false }),
        socialImpactSection: clonedData.socialImpactSection
          ? JSON.stringify(clonedData.socialImpactSection)
          : JSON.stringify({ active: false }),
        gallerySection: clonedData.gallerySection
          ? JSON.stringify(clonedData.gallerySection)
          : JSON.stringify({ active: false })
      };

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response = await fetchApi(
        `/monthly-event-config/create-or-update/${eventId}`,
        {
          method: 'POST',
          body: formData
        }
      );
      if (response?.success) {
        dispatch(addEditMonthlyEvnetConfigSuccess());
        // dispatch(setMonthlyEventConfigData(null));
        // dispatch(fetchMonthlyEventConfig(null));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
        dispatch(addEditMonthlyEvnetConfigSuccess(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMonthlyEvnetConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const fetchMonthlyEventConfig = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'monthly-event/fetchMonthlyEventConfig',
  async (eventId, { dispatch, rejectWithValue, getState }) => {
    try {
      dispatch(fetchMonthlyEventConfigStart());

      const response = await fetchApi(`/monthly-event-config/get/${eventId}`, {
        method: 'GET'
      });
      if (response?.success) {
        dispatch(fetchMonthlyEventConfigSuccess(response?.data));
        return response;
      } else {
        let errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchMonthlyEventConfigFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      let errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchMonthlyEventConfigFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const annuallyOverviewSlice = createSlice({
  name: 'annualOverview',
  initialState,
  reducers: {
    fetchMonthlyEventConfigStart(state) {
      (state.annuallyOverviewState.loading = true),
        (state.annuallyOverviewState.loading = null);
    },
    fetchMonthlyEventConfigSuccess(state, action) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.data = action.payload;
      state.annuallyOverviewState.error = null;
    },
    fetchMonthlyEventConfigFailure(state, action) {
      (state.annuallyOverviewState.loading = false),
        (state.annuallyOverviewState.data = action.payload);
      state.annuallyOverviewState.error = null;
    },
    setMonthlyEventConfigData(state, action) {
      state.annuallyOverviewState.data = action.payload;
    },
    updateMonthlyConfigData(state, action) {
      const oldData = state.annuallyOverviewState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.annuallyOverviewState.data = newData;
      } else {
        state.annuallyOverviewState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMonthlyEvnetConfigStart(state) {
      state.annuallyOverviewState.loading = true;
      state.annuallyOverviewState.addEditLoading = true;
      state.annuallyOverviewState.error = null;
    },
    addEditMonthlyEvnetConfigSuccess(state) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.addEditLoading = false;
      state.annuallyOverviewState.error = null;
    },
    addEditMonthlyEvnetConfigFailure(state, action) {
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.loading = false;
      state.annuallyOverviewState.error = action.payload;
    }
  }
});

export const {
  addEditMonthlyEvnetConfigFailure,
  addEditMonthlyEvnetConfigStart,
  addEditMonthlyEvnetConfigSuccess,
  fetchMonthlyEventConfigFailure,
  fetchMonthlyEventConfigStart,
  fetchMonthlyEventConfigSuccess,
  setMonthlyEventConfigData,
  updateMonthlyConfigData
} = annuallyOverviewSlice.actions;

export default annuallyOverviewSlice.reducer;
