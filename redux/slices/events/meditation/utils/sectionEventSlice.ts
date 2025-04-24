import Faq2 from '@/app/dashboard/events/annually/section/_components/others/Faq/Faq2';
import Faq1 from '@/app/dashboard/events/annually/section/_components/others/Faq/FaqDesign1';
import { RootState } from '@/redux/store';
import { fetchApi } from '@/services/utlis/fetchApi';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedAWSFields } from '@/utils/UploadNestedFiles';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { cloneDeep } from 'lodash';

export type IMeditationSection = BaseModel & {
  eventId?: string;
  name?: string;
  sequence?: string;
  scrollCSSId?: string;
  active?: boolean;
  designState?: {
    hero1: boolean;
    design1: boolean;
    design2: boolean;
    design3: boolean;
    design4: boolean;
    design5: boolean;
    design6: boolean;
    design7: boolean;
    design8: boolean;
    design9: boolean;
    design10: boolean;
    design11: boolean;
    design12: boolean;
    design13: boolean;
    design14: boolean;
    design15: boolean;
    design16: boolean;
    design17: boolean;
    design18: boolean;
    design19: boolean;
    design20: boolean;
    design21: boolean;
    design22: boolean;
    design23: boolean;
    design24: boolean;
    design25: boolean;
    design26: boolean;
    design27: boolean;
    design28: boolean;
    design29: boolean;
    design30: boolean;
    design31: boolean;
    design32: boolean;
    design33: boolean;
    design34: boolean;
    design35: boolean;
    design36: boolean;
    design37: boolean;
    design38: boolean;
    design39: boolean;
    heading1: boolean;
    heading2: boolean;
    heading3: boolean;
    heading4: boolean;
    heading5: boolean;
    faq1: boolean;
    faq2: boolean;
    faq3: boolean;
    donation: boolean;
    overview: boolean;
  };
  hero1?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };
  design1?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    featuredDataSection?: {
      type: 'image' | 'video';
      alignment?: 'left' | 'right';
      value?: File | string;
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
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
  };

  design2?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage: string;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right';
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLogoImage?: File | string;
      buttonLabel: {
        en?: string;
        hi?: string;
      };
    };
  };
  design3?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage: string;
    };
    detailSection?: {
      titleAlignment?: 'left' | 'right';
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    };
    logoSection?: {
      title: {
        en: string;
        hi: string;
      };
      logoImage: string;
    }[];
  };
  design4?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      value: File | string;
      color: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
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
  };
  design10?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage: string;
    };
    detailSection?: {
      detailAlignment?: 'bottom' | 'top';
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLabel: {
        en?: string;
        hi?: string;
      };
      backgroundColor: string;
    };
  };
  design11?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
      value: File | string;
    };
    quoteSection?: {
      active: boolean;
      quote: {
        en: string;
        hi: string;
      };
    };
    headerSection?: {
      active?: boolean;
      leftImage?: File | string;
      rightImage?: File | string;
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
    };
    detailSection?: {
      description: { en?: string; hi?: string };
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
    multiVideoSection?: {
      videoLink: string;
    }[];
  };
  design12?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      type?: 'image' | 'color';
      value?: File | string;
    };
    videoSection?: {
      videoLink: string;
    };
  };
  design13?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage?: File | string;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right';
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
      appleLink: string;
      googleLink: string;
      detailAlignImage?: File | string;
      mainFeaturedImage?: File | string;
    };
    bottomSection?: {
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
  };
  design14?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color?: string;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right';
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
    cardSection?: {
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
      cardImage: File | string;
    }[];
  };
  design15?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color?: string;
      backgroundImage?: string;
    };
    headerSection?: {
      title: { en?: string; hi?: string };
    };
    detailSection?: {
      backgroundColor?: string;
      detailAlignment?: 'left' | 'right';
      title?: { en?: string; hi?: string };
      description?: { en?: string; hi?: string };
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
  };
  design16: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    featuredImageSection?: {
      imageAlignment?: 'left' | 'right';
      featuredImage?: File | string;
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      titleBackgroundImage: File | string;
      description: { en?: string; hi?: string };
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
    };
  };
  design17: {
    backgroundSection?: {
      sectionType?: {
        name?: 'full' | 'container';
      };
      color?: string;
    };
    cardSection?: {
      title: {
        en: string;
        hi: string;
      };
      cardImage: string;
    }[];
  };
  design18: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage: string;
    };
    headingSection?: {
      active?: boolean;
      topImage?: File | string;
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    };
    featuredImageSection?: {
      imageAlignment?: 'left' | 'right';
      featuredImage?: File | string;
      title: { en?: string; hi?: string };
    };
    detailSection?: {
      buttonActive: boolean;
      eventDescription: { en?: string; hi?: string };
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
  };
  design19: {
    basicDetailSection?: {
      name: string;
      sequence: number;
      scrollCSSId?: string;
    };
    backgroundSection?: {
      backgroundImage: string;
      sectionType?: 'full' | 'container';
    };
    cardSection?: Array<{
      cardImage: string;
    }>;
  };
  design20?: {
    backgroundSection?: {
      color?: string;
      sectionType?: 'full' | 'container';
    };
    headingSection?: {
      title: {
        en: string;
        hi: string;
      };
      belowImage?: string;
    };
    detailSection?: {
      cardImage: string;
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    }[];
  };
  design21: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };
  design22: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      deskBackgroundImage?: File | string;
      mobBackgroundImage?: File | string;
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
  };

  design5?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      value: File | string;
    };
    featuredVideoSection?: {
      featuredVideo?: string;
    };
  };
  design6?: {
    backgroundSection?: {
      sectionType?: {
        name?: 'full' | 'container';
      };
      value: File | string;
      color: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string;
      imageAlignment?: 'left' | 'right';
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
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
  };

  design7?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage?: string;
      backgroundBgColor?: string;
    };
    detailSection?: {
      titleAlignment?: 'left' | 'right' | 'center';
      title: {
        en: string;
        hi: string;
      };
    };
    cardSection?: Array<{
      cardImage: string;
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
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    }>;
  };

  design8?: {
    sectionType?: 'full' | 'container';
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage?: string;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right' | 'center';
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    };
    multipleImageVideoSection?: {
      contentItems?: { type: 'video' | 'image'; value: string }[];
      active?: boolean;
    };
  };
  design9?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right';
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
      appleLink: string;
      googleLink: string;
      detailAlignImage?: File | string;
      mainFeaturedImage?: File | string;
    };
  };

  design23?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      deskBackgroundImage?: File | string;
      mobBackgroundImage?: File | string;
    };
  };
  design24?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
    headerSection?: {
      title?: {
        en: string;
        hi: string;
      };
    };
    detailSection?: {
      mapLink?: String;
      cardSection?: {
        title: { en: string; hi: string };
        description: { en: string; hi: string };
      }[];
    };
  };
  design25?: {
    backgroundSection?: {
      sectionType: 'full' | 'container';
      color: string;
    };
    headerSection?: {
      title: {
        en: string;
        hi: string;
      };
    };
  };
  design26?: {
    backgroundSection?: {
      sectionType: 'full' | 'container';
      color: string;
    };
    headerSection?: {
      active?: boolean;
      title: {
        en: string;
        hi: string;
      };
    };
  };

  design27?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    cardSection?: {
      cardImage: string;
      title: {
        en: string;
        hi: string;
      };
      description: {
        en: string;
        hi: string;
      };
    }[];
  };

  design28?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    featuredImageSection?: {
      firstImage?: File | string | null;
      secondImage?: File | string | null;
      thirdImage?: File | string | null;
      fourthImage?: File | string | null;
      fifthImage?: File | string | null;
      title?: {
        en?: string;
        hi?: string;
      };
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    };
  };
  design29?: {
    backgroundSection?: {
      sectionType: 'full' | 'container';
      backgroundBgColor: string;
    };
    featuredImageSection?: {
      featuredImage?: File | string | null;
      imageAlignment?: 'left' | 'right';
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
      buttonActive: boolean;
      buttonLink: string;
      buttonAlignment?: 'left' | 'right' | 'center';
      buttonLabelColor?: string;
      buttonBgColor?: string;
      buttonLabel?: {
        en?: string;
        hi?: string;
      };
    };
    cardSection?: {
      title: {
        en: string;
        hi: string;
      };
    }[];
  };

  design30?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage?: File | string | null;
    };
    detailSection?: {
      detailAlignment?: 'left' | 'right';
      title?: {
        en: string;
        hi: string;
      };
      description?: {
        en: string;
        hi: string;
      };
    };
  };
  design31?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundImage?: File | string | null;
    };
    detailSection?: {
      featuredImage?: File | string | null;
      title?: {
        en: string;
        hi: string;
      };
      description?: {
        en: string;
        hi: string;
      };
    };
  };
  design32?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };

  design33?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    featuredImageSection?: {
      leftImage?: File | string | null;
      midTopImage?: File | string | null;
      midBottomImage?: File | string | null;
      rightImage?: File | string | null;
    };
    detailSection?: {
      detailAlignment: 'left' | 'right';
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    };
  };

  design34?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };

  design35?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
    detailSection?: {
      title: {
        en: string;
        hi: string;
      };
    };
  };
  design36?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };

  design37?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    };
  };

  design38?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      backgroundBgColor?: string;
    };
    detailSection?: {
      title: { en?: string; hi?: string };
      description: { en?: string; hi?: string };
    };
  };

  design39?: {
    backgroundSection?: {
      sectionType: 'full' | 'container';
      backgroundBgColor: string;
    };
    featuredImageSection?: {
      featuredImage: File | string | null;
      imageAlignment?: 'left' | 'center' | 'right';
      imagePosition?: 'top' | 'bottom';
    };
    detailSection?: {
      title?: {
        en?: string;
        hi?: string;
      };
      description?: {
        en?: string;
        hi?: string;
      };
      subTitle?: {
        en?: string;
        hi?: string;
      };
      quotes?: {
        en?: string;
        hi?: string;
      };
    };
  };

  heading1?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    headerSection: {
      leftImage?: File | string;
      rightImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
      shortDescription: {
        en: string;
        hi: string;
      };
    };
  };
  heading2?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    headerSection: {
      leftImage?: File | string;
      rightImage?: File | string;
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
  };
  heading3?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    headerSection: {
      title: {
        en: string;
        hi: string;
      };
    };
  };
  heading4?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    headerSection: {
      bottomImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
    };
  };
  heading5?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
      color: string;
    };
    headerSection: {
      leftImage?: File | string;
      rightImage?: File | string;
      title: {
        en: string;
        hi: string;
      };
    };
  };

  faq1?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
    faqTitle: {
      title: {
        en: string;
        hi: string;
      };
    };
  };
  faq2?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
    faqTitle: {
      title: {
        en: string;
        hi: string;
      };
    };
  };

  faq3?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
    faqTitle: {
      title: {
        en: string;
        hi: string;
      };
    };
  };
  donation?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };
  overview?: {
    backgroundSection?: {
      sectionType?: 'full' | 'container';
    };
  };
};

interface MeditationSectionState {
  meditationSectionList: PaginationState<IMeditationSection[]>;
  singleMeditationSection: BaseState<IMeditationSection | null>;
}

const initialState: MeditationSectionState = {
  meditationSectionList: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IMeditationSection[]>,
  singleMeditationSection: {
    data: null,
    addEditLoading: false,
    loading: false,
    error: null
  } as BaseState<IMeditationSection | null>
};

// Add or edit meditation section thunk
export const addEditMeditationSection = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-section/addEdit',
  async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
      const {
        meditationSections: {
          singleMeditationSection: { data }
        }
      } = getState();
      dispatch(addEditMeditationSectionStart());

      if (!data) {
        return rejectWithValue('Please Provide Details');
      }

      // Create a deep clone of data to avoid mutating the original object
      const clonedData = cloneDeep(data);

      // Process AWS Fields for Image Uploads
      if (clonedData.hero1) {
        clonedData.hero1 = await processNestedAWSFields(clonedData.hero1);
      }
      if (clonedData.design1) {
        clonedData.design1 = await processNestedAWSFields(clonedData.design1);
      }
      if (clonedData.design2) {
        clonedData.design2 = await processNestedAWSFields(clonedData.design2);
      }
      if (clonedData.design3) {
        clonedData.design3 = await processNestedAWSFields(clonedData.design3);
      }
      if (clonedData.design4) {
        clonedData.design4 = await processNestedAWSFields(clonedData.design4);
      }
      if (clonedData.design5) {
        clonedData.design5 = await processNestedAWSFields(clonedData.design5);
      }
      if (clonedData.design6) {
        clonedData.design6 = await processNestedAWSFields(clonedData.design6);
      }
      if (clonedData.design7) {
        clonedData.design7 = await processNestedAWSFields(clonedData.design7);
      }
      if (clonedData.design8) {
        clonedData.design8 = await processNestedAWSFields(clonedData.design8);
      }
      if (clonedData.design10) {
        clonedData.design10 = await processNestedAWSFields(clonedData.design10);
      }

      if (clonedData.design9) {
        clonedData.design9 = await processNestedAWSFields(clonedData.design9);
      }

      if (clonedData.design11) {
        clonedData.design11 = await processNestedAWSFields(clonedData.design11);
      }
      if (clonedData.design12) {
        clonedData.design12 = await processNestedAWSFields(clonedData.design12);
      }
      if (clonedData.design13) {
        clonedData.design13 = await processNestedAWSFields(clonedData.design13);
      }
      if (clonedData.design14) {
        clonedData.design14 = await processNestedAWSFields(clonedData.design14);
      }
      if (clonedData.design15) {
        clonedData.design15 = await processNestedAWSFields(clonedData.design15);
      }
      if (clonedData.design16) {
        clonedData.design16 = await processNestedAWSFields(clonedData.design16);
      }
      if (clonedData.design17) {
        clonedData.design17 = await processNestedAWSFields(clonedData.design17);
      }
      if (clonedData.design18) {
        clonedData.design18 = await processNestedAWSFields(clonedData.design18);
      }
      if (clonedData.design19) {
        clonedData.design19 = await processNestedAWSFields(clonedData.design19);
      }
      if (clonedData.design21) {
        clonedData.design21 = await processNestedAWSFields(clonedData.design21);
      }

      if (clonedData.design22) {
        clonedData.design22 = await processNestedAWSFields(clonedData.design22);
      }

      if (clonedData.design23) {
        clonedData.design23 = await processNestedAWSFields(clonedData.design23);
      }
      if (clonedData.design24) {
        clonedData.design24 = await processNestedAWSFields(clonedData.design24);
      }
      if (clonedData.design25) {
        clonedData.design25 = await processNestedAWSFields(clonedData.design25);
      }
      if (clonedData.design26) {
        clonedData.design26 = await processNestedAWSFields(clonedData.design26);
      }
      if (clonedData.design27) {
        clonedData.design27 = await processNestedAWSFields(clonedData.design27);
      }
      if (clonedData.design28) {
        clonedData.design28 = await processNestedAWSFields(clonedData.design28);
      }
      if (clonedData.design29) {
        clonedData.design29 = await processNestedAWSFields(clonedData.design29);
      }
      if (clonedData.design30) {
        clonedData.design30 = await processNestedAWSFields(clonedData.design30);
      }
      if (clonedData.design31) {
        clonedData.design31 = await processNestedAWSFields(clonedData.design31);
      }
      if (clonedData.design32) {
        clonedData.design32 = await processNestedAWSFields(clonedData.design32);
      }
      if (clonedData.design33) {
        clonedData.design33 = await processNestedAWSFields(clonedData.design33);
      }
      if (clonedData.design34) {
        clonedData.design34 = await processNestedAWSFields(clonedData.design34);
      }
      if (clonedData.design35) {
        clonedData.design35 = await processNestedAWSFields(clonedData.design35);
      }
      if (clonedData.design36) {
        clonedData.design36 = await processNestedAWSFields(clonedData.design36);
      }
      if (clonedData.design37) {
        clonedData.design37 = await processNestedAWSFields(clonedData.design37);
      }
      if (clonedData.design38) {
        clonedData.design38 = await processNestedAWSFields(clonedData.design38);
      }
      if (clonedData.design39) {
        clonedData.design39 = await processNestedAWSFields(clonedData.design39);
      }
      if (clonedData.heading1) {
        clonedData.heading1 = await processNestedAWSFields(clonedData.heading1);
      }
      if (clonedData.heading2) {
        clonedData.heading2 = await processNestedAWSFields(clonedData.heading2);
      }
      if (clonedData.heading3) {
        clonedData.heading3 = await processNestedAWSFields(clonedData.heading3);
      }

      if (clonedData.heading4) {
        clonedData.heading4 = await processNestedAWSFields(clonedData.heading4);
      }

      if (clonedData.heading5) {
        clonedData.heading5 = await processNestedAWSFields(clonedData.heading5);
      }

      if (clonedData.faq1) {
        clonedData.faq1 = await processNestedAWSFields(clonedData.faq1);
      }
      if (clonedData.faq2) {
        clonedData.faq2 = await processNestedAWSFields(clonedData.faq2);
      }
      if (clonedData.faq3) {
        clonedData.faq3 = await processNestedAWSFields(clonedData.faq3);
      }
      if (clonedData.overview) {
        clonedData.overview = await processNestedAWSFields(clonedData.overview);
      }

      const formData = new FormData();
      const reqData: any = {
        eventId: clonedData.eventId,
        name: clonedData.name,
        sequence: clonedData.sequence,
        scrollCSSId: clonedData.scrollCSSId,
        active: clonedData.active,
        designState: clonedData.designState
          ? JSON.stringify(clonedData.designState)
          : JSON.stringify({
              design1: true,
              design2: false,
              design3: false,
              design4: false,
              design5: false,
              design6: false,
              design7: false,
              design8: false,
              design9: false,
              design10: false
            }),
        hero1: clonedData.hero1
          ? JSON.stringify(clonedData.hero1)
          : JSON.stringify({}),
        design1: clonedData.design1
          ? JSON.stringify(clonedData.design1)
          : JSON.stringify({}),
        design2: clonedData.design2
          ? JSON.stringify(clonedData.design2)
          : JSON.stringify({}),
        design3: clonedData.design3
          ? JSON.stringify(clonedData.design3)
          : JSON.stringify({}),
        design4: clonedData.design4
          ? JSON.stringify(clonedData.design4)
          : JSON.stringify({}),
        design5: clonedData.design5
          ? JSON.stringify(clonedData.design5)
          : JSON.stringify({}),
        design6: clonedData.design6
          ? JSON.stringify(clonedData.design6)
          : JSON.stringify({}),
        design7: clonedData.design7
          ? JSON.stringify(clonedData.design7)
          : JSON.stringify({}),
        design8: clonedData.design8
          ? JSON.stringify(clonedData.design8)
          : JSON.stringify({}),

        design9: clonedData.design9
          ? JSON.stringify(clonedData.design9)
          : JSON.stringify({}),
        design10: clonedData.design10
          ? JSON.stringify(clonedData.design10)
          : JSON.stringify({}),

        design11: clonedData.design11
          ? JSON.stringify(clonedData.design11)
          : JSON.stringify({}),
        design12: clonedData.design12
          ? JSON.stringify(clonedData.design12)
          : JSON.stringify({}),
        design13: clonedData.design13
          ? JSON.stringify(clonedData.design13)
          : JSON.stringify({}),
        design14: clonedData.design14
          ? JSON.stringify(clonedData.design14)
          : JSON.stringify({}),
        design15: clonedData.design15
          ? JSON.stringify(clonedData.design15)
          : JSON.stringify({}),
        design16: clonedData.design16
          ? JSON.stringify(clonedData.design16)
          : JSON.stringify({}),
        design17: clonedData.design17
          ? JSON.stringify(clonedData.design17)
          : JSON.stringify({}),
        design18: clonedData.design18
          ? JSON.stringify(clonedData.design18)
          : JSON.stringify({}),
        design19: clonedData.design19
          ? JSON.stringify(clonedData.design19)
          : JSON.stringify({}),
        design21: clonedData.design21
          ? JSON.stringify(clonedData.design21)
          : JSON.stringify({}),
        design22: clonedData.design22
          ? JSON.stringify(clonedData.design22)
          : JSON.stringify({}),
        design23: clonedData.design23
          ? JSON.stringify(clonedData.design23)
          : JSON.stringify({}),
        design24: clonedData.design24
          ? JSON.stringify(clonedData.design24)
          : JSON.stringify({}),
        design25: clonedData.design25
          ? JSON.stringify(clonedData.design25)
          : JSON.stringify({}),
        design26: clonedData.design26
          ? JSON.stringify(clonedData.design26)
          : JSON.stringify({}),
        design27: clonedData.design27
          ? JSON.stringify(clonedData.design27)
          : JSON.stringify({}),
        design28: clonedData.design28
          ? JSON.stringify(clonedData.design28)
          : JSON.stringify({}),
        design29: clonedData.design29
          ? JSON.stringify(clonedData.design29)
          : JSON.stringify({}),
        design30: clonedData.design30
          ? JSON.stringify(clonedData.design30)
          : JSON.stringify({}),
        design31: clonedData.design31
          ? JSON.stringify(clonedData.design31)
          : JSON.stringify({}),
        design32: clonedData.design32
          ? JSON.stringify(clonedData.design32)
          : JSON.stringify({}),
        design33: clonedData.design33
          ? JSON.stringify(clonedData.design33)
          : JSON.stringify({}),
        design34: clonedData.design34
          ? JSON.stringify(clonedData.design34)
          : JSON.stringify({}),
        design35: clonedData.design35
          ? JSON.stringify(clonedData.design35)
          : JSON.stringify({}),
        design36: clonedData.design36
          ? JSON.stringify(clonedData.design36)
          : JSON.stringify({}),
        design37: clonedData.design37
          ? JSON.stringify(clonedData.design37)
          : JSON.stringify({}),
        design38: clonedData.design38
          ? JSON.stringify(clonedData.design38)
          : JSON.stringify({}),
        design39: clonedData.design39
          ? JSON.stringify(clonedData.design39)
          : JSON.stringify({}),
        heading1: clonedData.heading1
          ? JSON.stringify(clonedData.heading1)
          : JSON.stringify({}),
        heading2: clonedData.heading2
          ? JSON.stringify(clonedData.heading2)
          : JSON.stringify({}),
        heading3: clonedData.heading3
          ? JSON.stringify(clonedData.heading3)
          : JSON.stringify({}),
        heading4: clonedData.heading4
          ? JSON.stringify(clonedData.heading4)
          : JSON.stringify({}),
        heading5: clonedData.heading5
          ? JSON.stringify(clonedData.heading5)
          : JSON.stringify({}),
        faq1: clonedData.faq1
          ? JSON.stringify(clonedData.faq1)
          : JSON.stringify({}),
        faq2: clonedData.faq2
          ? JSON.stringify(clonedData.faq2)
          : JSON.stringify({}),
        faq3: clonedData.faq3
          ? JSON.stringify(clonedData.faq3)
          : JSON.stringify({}),
        overview: clonedData.overview
          ? JSON.stringify(clonedData.overview)
          : JSON.stringify({})
      };

      console.log('The designData 18 value is:', clonedData?.design19);

      Object.entries(reqData).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value as string | Blob);
        }
      });

      let response;
      if (!entityId) {
        response = await fetchApi('/meditation-section/create', {
          method: 'POST',
          body: formData
        });
      } else {
        response = await fetchApi(`/meditation-section/update/${entityId}`, {
          method: 'PUT',
          body: formData
        });
      }

      if (response?.success) {
        dispatch(addEditMeditationSectionSuccess());
        dispatch(fetchMeditationSectionList({ eventId: clonedData?.eventId }));
        return response;
      } else {
        const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
        dispatch(addEditMeditationSectionFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(addEditMeditationSectionFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Fetch annually section list thunk
export const fetchMeditationSectionList = createAsyncThunk<
  any,
  {
    page?: number;
    pageSize?: number;
    keyword?: string;
    field?: string;
    eventId?: string;
    active?: string;
    exportData?: boolean;
  } | void,
  { state: RootState }
>(
  'meditation-sections/fetchList',
  async (input, { dispatch, rejectWithValue }) => {
    try {
      const { page, pageSize, keyword, field, active, exportData, eventId } =
        input || {};

      dispatch(fetchMeditationSectionListStart());

      const response = await fetchApi(
        `/meditation-section/all/${eventId}?page=${page || 1}&limit=${
          pageSize || 5
        }&field=${field || ''}&text=${keyword || ''}&active=${
          active || ''
        }&exportData=${exportData || false}`,
        { method: 'GET' }
      );

      if (response?.success) {
        if (!input?.exportData) {
          dispatch(
            fetchMeditationSectionListSuccess({
              data: response.sectionList as IMeditationSection[],
              totalCount: response.totalSections
            })
          );
        } else {
          dispatch(fetchMeditationSectionExportLoading(false));
        }
        return response;
      } else {
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchMeditationSectionListFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

// Fetch single annually section thunk
export const fetchSingleMeditationSection = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>(
  'meditation-sections/fetchSingle',
  async (entityId, { dispatch, rejectWithValue }) => {
    try {
      dispatch(fetchSingleMeditationSectionStart());

      if (!entityId) {
        dispatch(fetchSingleMeditationSectionFailure('Entity ID is required'));
        return rejectWithValue('Entity ID is required');
      }

      const response = await fetchApi(`/meditation-section/get/${entityId}`, {
        method: 'GET'
      });

      if (response?.success) {
        dispatch(
          fetchSingleMeditationSectionSuccess(
            response.data as IMeditationSection
          )
        );
        return response;
      } else {
        const errorMsg = response?.data?.message || 'Something Went Wrong';
        dispatch(fetchSingleMeditationSectionFailure(errorMsg));
        return rejectWithValue(errorMsg);
      }
    } catch (error: any) {
      const errorMsg = error?.message || 'Something Went Wrong';
      dispatch(fetchSingleMeditationSectionFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

const meditationSectionSlice = createSlice({
  name: 'annuallySections',
  initialState,
  reducers: {
    setMeditationSectionData(state, action) {
      state.singleMeditationSection.data = action.payload as IMeditationSection;
    },
    updateMeditationSectionData(state, action) {
      const oldData = state.singleMeditationSection.data;
      const keyFirst = Object.keys(action.payload)[0];

      if (keyFirst.includes('.')) {
        const newData = { ...oldData } as any;
        setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
        state.singleMeditationSection.data = newData as IMeditationSection;
      } else {
        state.singleMeditationSection.data = {
          ...oldData,
          ...action.payload
        } as IMeditationSection;
      }
    },
    addEditMeditationSectionStart(state) {
      state.singleMeditationSection.loading = true;
      state.singleMeditationSection.addEditLoading = true;
      state.singleMeditationSection.error = null;
    },
    addEditMeditationSectionSuccess(state) {
      state.singleMeditationSection.loading = false;
      state.singleMeditationSection.addEditLoading = false;
      state.singleMeditationSection.error = null;
    },
    addEditMeditationSectionFailure(state, action) {
      state.singleMeditationSection.loading = false;
      state.singleMeditationSection.addEditLoading = false;
      state.singleMeditationSection.error = action.payload;
    },
    fetchMeditationSectionListStart(state) {
      state.meditationSectionList.loading = true;
      state.meditationSectionList.error = null;
    },
    fetchMeditationSectionListSuccess(state, action) {
      state.meditationSectionList.loading = false;
      const { data, totalCount } = action.payload;
      state.meditationSectionList.data = data as IMeditationSection[];
      state.meditationSectionList.pagination.totalCount = totalCount;
      state.meditationSectionList.error = null;
    },
    fetchMeditationSectionListFailure(state, action) {
      state.meditationSectionList.loading = false;
      state.meditationSectionList.error = action.payload;
    },
    fetchSingleMeditationSectionStart(state) {
      state.singleMeditationSection.loading = true;
      state.singleMeditationSection.error = null;
    },
    fetchSingleMeditationSectionSuccess(state, action) {
      state.singleMeditationSection.loading = false;
      state.singleMeditationSection.data = action.payload as IMeditationSection;
      state.singleMeditationSection.error = null;
    },
    fetchSingleMeditationSectionFailure(state, action) {
      state.singleMeditationSection.loading = false;
      state.singleMeditationSection.error = action.payload;
    },
    fetchMeditationSectionExportLoading(state, action) {
      state.meditationSectionList.loading = action.payload;
    },
    resetsingleMeditationSection(state) {
      state.singleMeditationSection = {
        data: null,
        loading: false,
        error: null
      };
    }
  }
});

export const {
  setMeditationSectionData,
  updateMeditationSectionData,
  addEditMeditationSectionStart,
  addEditMeditationSectionSuccess,
  addEditMeditationSectionFailure,
  fetchMeditationSectionListStart,
  fetchMeditationSectionListSuccess,
  fetchMeditationSectionListFailure,
  fetchMeditationSectionExportLoading,
  fetchSingleMeditationSectionStart,
  fetchSingleMeditationSectionSuccess,
  fetchSingleMeditationSectionFailure,
  resetsingleMeditationSection
} = meditationSectionSlice.actions;

export default meditationSectionSlice.reducer;
