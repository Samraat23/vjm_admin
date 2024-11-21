import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from "./slices/employeeSlice";
import departmentReducer from "./slices/departmentSlice";

export const makeStore = () => {
    return configureStore({
        reducer: {
            employee: employeeReducer,
            department: departmentReducer,
        },
    })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']