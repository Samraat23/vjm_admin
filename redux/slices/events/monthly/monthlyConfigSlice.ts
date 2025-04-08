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

export type IMonthlyConfig = BaseModel & {
  timerCountdownSection?: {
    active?: boolean;
    dateTime?: string;
    buttonActive?: boolean;
    title?: {
      en?: string;
      hi?: string;
    };
    shortDescription?: {
      en?: string;
      hi?: string;
    };
    button?: {
      buttonLink?: string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
  };
  aboutEventMultipleVideoSection?: {
    contentItems?: { type: 'video' | 'image'; value: string }[];
    content?: {
      description?: {
        en?: string;
        hi?: string;
      };
      startDate?: {
        en?: string;
        hi?: string;
      };
      endDate?: {
        en?: string;
        hi?: string;
      };
      eventLocation?: {
        en?: string;
        hi?: string;
      };
      eventTime?: {
        en?: string;
        hi?: string;
      };
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
      buttonLink?: string;
    };
    active?: boolean;
  };
  upcomingProgramSection?: {
    title?: {
      en?: string;
      hi?: string;
    };
    active?: boolean;
  };
  overviewSection?: {
    backgroundImage?: string;
    textAlignment?: string;
    content?: {
      title?: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    };
    active?: boolean;
  };
  commonDetailSection?: {
    description?: {
      en?: string;
      hi?: string;
    };
    active?: boolean;
  };
  mainVideoSection?: {
    videoLink?: string;
    active?: boolean;
  };
  eventCalendarSection?: {
    title?: {
      en: string;
      hi: string;
    };
    active?: boolean;
  };
  upcomingEventSection?: {
    title?: {
      en: string;
      hi: string;
    };
    active?: boolean;
  };
  faqSection?: {
    bottomImage?: string;
    title?: {
      en?: string;
      hi?: string;
    };
    active?: boolean;
  };
  testimonialSection?: {
    content?: {
      title?: {
        en: string;
        hi: string;
      };
      description?: {
        en: string;
        hi: string;
      };
    };
    active?: boolean;
  };
  articleNewsBlogSection?: {
    logoImage?: string;
    content?: {
      textAlignWithLogo?: {
        en?: string;
        hi?: string;
      };
      title?: {
        en?: string;
        hi?: string;
      };
    };
    active?: boolean;
  };
  socialImpactSection?: {
    logoImage?: string;
    content?: {
      textAlignWithLogo?: {
        en?: string;
        hi?: string;
      };
      title?: {
        en?: string;
        hi?: string;
      };
    };
    active?: boolean;
  };
  gallerySection?: {
    logoImage?: string;
    content?: {
      textAlignWithLogo?: {
        en?: string;
        hi?: string;
      };
    };
    active?: boolean;
  };
  eventId?: string;
};

const initialState = {
  monthlyEventConfigState: {
    data: null,
    loading: null,
    addEditLoading: false,
    error: null
  } as BaseState<IMonthlyConfig | null>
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
          monthlyEventConfigState: { data }
        }
      } = getState();

      console.log('Test');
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

      console.log('The clonedData value is:', clonedData);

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

const monthlyConfigSlice = createSlice({
  name: 'monthlyConfig',
  initialState,
  reducers: {
    fetchMonthlyEventConfigStart(state) {
      (state.monthlyEventConfigState.loading = true),
        (state.monthlyEventConfigState.loading = null);
    },
    fetchMonthlyEventConfigSuccess(state, action) {
      state.monthlyEventConfigState.loading = false;
      state.monthlyEventConfigState.data = action.payload;
      state.monthlyEventConfigState.error = null;
    },
    fetchMonthlyEventConfigFailure(state, action) {
      (state.monthlyEventConfigState.loading = false),
        (state.monthlyEventConfigState.data = action.payload);
      state.monthlyEventConfigState.error = null;
    },
    setMonthlyEventConfigData(state, action) {
      state.monthlyEventConfigState.data = action.payload;
    },
    updateMonthlyConfigData(state, action) {
      const oldData = state.monthlyEventConfigState.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData };
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.monthlyEventConfigState.data = newData;
      } else {
        state.monthlyEventConfigState.data = {
          ...oldData,
          ...action.payload
        };
      }
    },
    addEditMonthlyEvnetConfigStart(state) {
      state.monthlyEventConfigState.loading = true;
      state.monthlyEventConfigState.addEditLoading = true;
      state.monthlyEventConfigState.error = null;
    },
    addEditMonthlyEvnetConfigSuccess(state) {
      state.monthlyEventConfigState.loading = false;
      state.monthlyEventConfigState.addEditLoading = false;
      state.monthlyEventConfigState.error = null;
    },
    addEditMonthlyEvnetConfigFailure(state, action) {
      state.monthlyEventConfigState.loading = false;
      state.monthlyEventConfigState.loading = false;
      state.monthlyEventConfigState.error = action.payload;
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
} = monthlyConfigSlice.actions;

export default monthlyConfigSlice.reducer;
