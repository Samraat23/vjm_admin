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
import publicationReducer from './slices/publicationSlice';
import authorReducer from './slices/publication/authorSlice';
import bookConfig from './slices/bookConfigSlice';
import publicationConfigReducer from './slices/publicationConfigSlice';
import publishersReducer from './slices/publication/publisherSlice';
import BookReducer from './slices/publication/bookSlice';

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
      publication: publicationReducer,
      author: authorReducer,
      ebook: bookConfig,
      publicationConfig: publicationConfigReducer,
      publishers: publishersReducer,
      book: BookReducer
    }
  });
};

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>;
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];
