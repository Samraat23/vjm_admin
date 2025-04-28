import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from './slices/employeeSlice';
import departmentReducer from './slices/departmentSlice';
import moduleReducer from './slices/moduleSlice';
import courseReducer from './slices/courseSlice';
import eventReducer from './slices/eventSlice';
import wallpaperReducer from './slices/wallpaperSlice';
import wisdomReducer from './slices/wisdomSlice';
import tagsReducer from './slices/tagsSlice';
import configReducer from './slices/configSlice';
import settingReducer from './slices/settingSlice';
import publicationCategoryReducer from './slices/publication/categorySlice';
import authorReducer from './slices/publication/authorSlice';
import publishersReducer from './slices/publication/publisherSlice';
import BookReducer from './slices/publication/bookSlice';
import PublicationConfigReducer from './slices/publication/configSlice';
import BookListFaqReducer from './slices/publication/bookListFaqSlice';
import EnewsListReducer from './slices/publication/enewsSlice';
import JeevanSanchetnaReducer from './slices/publication/jeevanSanchetnaSlice';
import PagesReducer from './slices/pagesSlice';
import featuredStoriesReducer from './slices/news/featuredStoriesSlice';
import newsconfigReducer from './slices/news/configSlice';
import pressReleaseReducer from './slices/news/pressReleaseSlice';
import poojaCategoryReducer from './slices/yugrishi_pooja_center/categorySlice';
import poojaItemReducer from './slices/yugrishi_pooja_center/itemSlice';
import yugrishiListFaqReducer from './slices/yugrishi_pooja_center/faqSlice';
import poojaListReducer from './slices/yugrishi_pooja_center/poojaListSlice';
import poojaEventListReducer from './slices/yugrishi_pooja_center/eventSlice';
import slidersReducer from './slices/yugrishi_pooja_center/sliderSlice';
import poojaConfigReducer from './slices/yugrishi_pooja_center/configSlice';
import poojaPurnimaReducer from './slices/yugrishi_pooja_center/purnimaSlice';
import authLoginReducer from './slices/auth/loginSlice';
import authRegisterReducer from './slices/auth/registerSlice';
import authOTPReducer from './slices/auth/otpSlice';
import authForgotReducer from './slices/auth/forgot-passwordSlice';
import authResetReducer from './slices/auth/reset-passwordSlice';
import monthlyEventReducer from './slices/events/monthly/monthyEventSlice';
import sliderEventReducer from './slices/events/utils/eventSliderSlice';
import upcomingEventReducer from './slices/events/utils/upcomingProgramSlice';
import calendarReducer from './slices/calendar/calendarSlice';
import commonSubEventReducer from './slices/events/utils/commonSubEventSlice';
import faqEventReducer from './slices/events/utils/eventFaqSlice';
import faqSubEventReducer from './slices/events/utils/eventSubFaqSlice';
import testimonialReducer from './slices/events/utils/eventTestimonial';
import SocialImapctReducer from './slices/events/utils/eventSocialImpact';
import galleryReducer from './slices/events/utils/gallerySlice';
import monthlySubEventReducer from './slices/events/monthly/monthlySubEventSlice';
import sliderSubEventsReducer from './slices/events/utils/subEventSliderSlice';
import monthlyEventConfigReducer from './slices/events/monthly/monthlyConfigSlice';
import specialEventConfigReducer from './slices/events/special/specialConfigSlice';
import eventScheduleReducer from './slices/events/utils/eventScheduleSlice';
import eventSpeakingReducer from './slices/events/utils/eventSpeakingSlice';
import eventSubGalleryReducer from './slices/events/utils/eventSubGallerySlice';
import annuallyEventReducer from './slices/events/annually/utils/annuallyEventSlice';
import specialEventReducer from './slices/events/special/specialEventSlice';
import headerEventReducer from './slices/events/annually/utils/headerEventSlice';
import annualFaqReducer from './slices/events/annually/utils/annuallyFaqSlice';
import annuallyEventsTestimonialReducer from './slices/events/annually/utils/testimonialSlice';
import homeSliderEventReducer from './slices/events/special/utils/eventSliderSlice';
import annualOverviewReducer from './slices/events/annually/utils/overviewEventSlice';
import giftSlidersEventReducer from './slices/events/annually/utils/annuallyGiftSliderSlice';
import annuallyEventConfigReducer from './slices/events/annually/utils/annuallyConfigSlice';
import benefitsSlidersEventsReducer from './slices/events/annually/utils/annuallyBenefitsSlice';
import meditationEventsReducer from './slices/events/meditation/meditationEventSlice';
import specialGalleryReducer from './slices/events/special/utils/galleryEventSlice';
import specialHeaderReducer from './slices/events/special/utils/headerEventSlice';
import specialOverviewReducer from './slices/events/special/utils/overviewEventSlice';
import specialSectionReducer from './slices/events/special/utils/sectionEventSlice';
import specialBenefitReducer from './slices/events/special/utils/specialBenefitsSlice';
import specialGiftReducer from './slices/events/special/utils/specialGiftSliderSlice';

import specialCompetitonReducer from './slices/events/special/utils/eventCompetitonSlice';
import specialCulturalReducer from './slices/events/special/utils/eventCulturalSlice';
import annuallySectionsEventReducer from './slices/events/annually/utils/sectionEventSlice';
import annuallyGalleryReducer from './slices/events/annually/utils/gallerySlice';
import meditationEventsTestimonialReducer from './slices/events/meditation/utils/eventTestimonial';
import meditationHeaderEventsReducer from './slices/events/meditation/utils/headerEventSlice';
import meditationOverviewReducer from './slices/events/meditation/utils/overviewEventSlice';
import meditationGiftSlidersEventsReducer from './slices/events/meditation/utils/meditationGiftSliderSlice';
import annuallySliderEventsReducer from './slices/events/annually/utils/annuallySliderSlice';
import annuallyCompetitionEventsReducer from './slices/events/annually/utils/eventCompetitonSlice';
import annuallyCulturalEventsReducer from './slices/events/annually/utils/eventCulturalSlice';

import introScreenReducer from './slices/introScreenSlice';

import meditationBenefitSliderReducer from './slices/events/meditation/utils/meditationBenefitsSlice';
import meditationGalleryEventsReducer from './slices/events/meditation/utils/gallerySlice';
import meditationSectionsEventReducer from './slices/events/meditation/utils/sectionEventSlice';
import meditationSliderEventsReducer from './slices/events/meditation/utils/meditationSliderSlice';
import meditationCompetitionEventsReducer from './slices/events/meditation/utils/eventCompetitonSlice';
import meditationCulturalEventsReducer from './slices/events/meditation/utils/eventCulturalSlice';
import meditationConfigReducer from './slices/events/meditation/utils/meditationConfigSlice';

// Custom Events
import customEventReducers from './slices/events/custom/customEventSlice';
import customBenefitReducers from './slices/events/custom/utils/customBenefitSlice';
import customCompetitionReducers from './slices/events/custom/utils/customCompetitionSlice';
import customConfigReducers from './slices/events/custom/utils/customConfigSlice';
import customCulturalReducers from './slices/events/custom/utils/customCulturalSlice';
import customFaqReducers from './slices/events/custom/utils/customFaqSlice';
import customGalleryReducers from './slices/events/custom/utils/customGallerySlice';
import customGiftReducers from './slices/events/custom/utils/customGiftSlice';
import customHeaderReducers from './slices/events/custom/utils/customHeaderSlice';
import customOverviewReducers from './slices/events/custom/utils/customOverviewSlice';
import customSectionReducers from './slices/events/custom/utils/customSectionSlice';
import customSliderReducers from './slices/events/custom/utils/customSliderSlice';
import customTestimonialReducers from './slices/events/custom/utils/customTestimonialSlice';

export const makeStore = () => {
  return configureStore({
    reducer: {
      employee: employeeReducer,
      department: departmentReducer,
      module: moduleReducer,
      course: courseReducer,
      event: eventReducer,
      wallpaper: wallpaperReducer,
      wisdom: wisdomReducer,
      tags: tagsReducer,
      config: configReducer,
      settings: settingReducer,
      publicationcategory: publicationCategoryReducer,
      author: authorReducer,
      publishers: publishersReducer,
      book: BookReducer,
      publicationconfig: PublicationConfigReducer,
      bookListFaq: BookListFaqReducer,
      enews: EnewsListReducer,
      jeevansanchetna: JeevanSanchetnaReducer,
      pages: PagesReducer,
      featuredstories: featuredStoriesReducer,
      newsconfig: newsconfigReducer,
      pressrelease: pressReleaseReducer,
      poojaCategory: poojaCategoryReducer,
      poojaItem: poojaItemReducer,
      poojaList: poojaListReducer,
      poojaEventList: poojaEventListReducer,
      yugrishiListFaq: yugrishiListFaqReducer,
      sliders: slidersReducer,
      poojaConfig: poojaConfigReducer,
      poojaPurnima: poojaPurnimaReducer,
      authLogin: authLoginReducer,
      authRegister: authRegisterReducer,
      authOTP: authOTPReducer,
      authForgot: authForgotReducer,
      authReset: authResetReducer,

      // Event Store
      monthlyEvents: monthlyEventReducer,
      sliderEvents: sliderEventReducer,
      eventUpcomingProgram: upcomingEventReducer,
      eventCalendar: calendarReducer,
      galleryEvents: galleryReducer,
      monthlyEventConfig: monthlyEventConfigReducer,
      commonSubEvent: commonSubEventReducer,
      eventFaq: faqEventReducer,
      eventTestimonial: testimonialReducer,
      SocialImapct: SocialImapctReducer,
      sliderSubEvents: sliderSubEventsReducer,
      monthlySubEvents: monthlySubEventReducer,
      eventSchedule: eventScheduleReducer,
      eventSpeaking: eventSpeakingReducer,
      eventSubGallery: eventSubGalleryReducer,
      specialEvents: specialEventReducer,
      subEventFaq: faqSubEventReducer,

      //annually
      annuallyEvents: annuallyEventReducer,
      headerEvents: headerEventReducer,
      annualEventsFaq: annualFaqReducer,
      homeSliderEvents: homeSliderEventReducer,
      annuallyEventsTestimonial: annuallyEventsTestimonialReducer,
      annualyOverview: annualOverviewReducer,
      annuallySlider: annuallySliderEventsReducer,
      annuallyCompetition: annuallyCompetitionEventsReducer,
      annuallyCultural: annuallyCulturalEventsReducer,

      // Meditation
      meditationEvents: meditationEventsReducer,
      meditationEventsTestimonial: meditationEventsTestimonialReducer,
      meditationHeaderEvents: meditationHeaderEventsReducer,
      meditationOverview: meditationOverviewReducer,
      meditationGiftSlidersEvents: meditationGiftSlidersEventsReducer,
      meditationSlider: meditationSliderEventsReducer,
      meditationCompetition: meditationCompetitionEventsReducer,
      meditationCultural: meditationCulturalEventsReducer,
      meditationEventConfig: meditationConfigReducer,

      specialGalleryEvent: specialGalleryReducer,
      specialHeaderEvents: specialHeaderReducer,
      specialOverview: specialOverviewReducer,
      specialSections: specialSectionReducer,
      specialBenefitSlider: specialBenefitReducer,
      specialGiftSlidersEvents: specialGiftReducer,

      specialCompetitionEvent: specialCompetitonReducer,
      specialCulturalEvent: specialCulturalReducer,
      giftSlidersEvents: giftSlidersEventReducer,
      annuallyEventConfig: annuallyEventConfigReducer,
      benefitsSlidersEvents: benefitsSlidersEventsReducer,
      annuallySections: annuallySectionsEventReducer,
      annuallyGallaryEvents: annuallyGalleryReducer,
      specialEventConfig: specialEventConfigReducer,

      introScreen: introScreenReducer,

      meditationBenefitSlider: meditationBenefitSliderReducer,
      mediatationGalleryEvents: meditationGalleryEventsReducer,
      meditationSections: meditationSectionsEventReducer,

      // Custom Event
      customEvents: customEventReducers,
      customBenefit: customBenefitReducers,
      customCompetition: customCompetitionReducers,
      customCultural: customCulturalReducers,
      customFaq: customFaqReducers,
      customGallery: customGalleryReducers,
      customGift: customGiftReducers,
      customHeader: customHeaderReducers,
      customConfig: customConfigReducers,
      customOverview: customOverviewReducers,
      customSection: customSectionReducers,
      customSlider: customSliderReducers,
      customTestimonial: customTestimonialReducers
    }
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
