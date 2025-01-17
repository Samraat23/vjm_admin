import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { fetchApi } from '@/services/utlis/fetchApi';
import cloneDeep from 'lodash/cloneDeep';
import { BaseState } from '@/types/globals';
import { setNestedProperty } from '@/utils/SetNestedProperty';
import { processNestedFields } from '@/utils/UploadNestedFiles';
// Define the type for the Wisdom Config Page schema
export type IWisdomConfigPage = {
    metaTitle?: string;
    metaDescription?: string;
    metaKeyword?: string;

    web?: {
        web_images: {
            desk_banner_image?: string;
            mob_banner_image?: string;
        },
        desk: {
            title: {
                en: string,
                hi: string,
            };
            description: {
                en: string,
                hi: string,
            };
        };
        mob: {
            title: {
                en: string,
                hi: string,
            };
            description: {
                en: string,
                hi: string,
            };
        };
    };
    app?: {
        app_images: {
            app_banner_image?: string;
        }
        title: {
            en: string,
            hi: string,
        };
        description: {
            en: string,
            hi: string,
        };
    };
}

const initialState = {
    wisdomPageConfigState: {
        data: null,
        loading: null,
        error: null
    } as BaseState<IWisdomConfigPage | null>,

};

export const addEditWisdomConfigPage = createAsyncThunk<
    any, null,
    { state: RootState }
>('config/wisdompage', async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
        const {
            config: {
                wisdomPageConfigState: { data }
            }
        } = getState();

        dispatch(addEditWisdomConfigPageStart());

        if (!data) {
            return rejectWithValue('Please Provide Details');
        }
        // Create a deep clone of data to avoid mutating the original object
        const clonedData = cloneDeep(data);

        let updatedWebContent = {};
        if (clonedData.web?.web_images) {
            updatedWebContent = await processNestedFields(clonedData.web.web_images || {});
            console.log("The updatedWebContent Value is:", updatedWebContent);
            clonedData.web.web_images = updatedWebContent; // Update cloned data
        }

        let updatedAppContent = {};
        if (clonedData.app?.app_images) {
            updatedAppContent = await processNestedFields(clonedData.app.app_images || {});
            console.log("The updatedAppContent Value is:", updatedWebContent);
            clonedData.app.app_images = updatedAppContent; // Update cloned data
        }

        const formData = new FormData();
        const reqData: any = {
            metaTitle: clonedData.metaTitle,
            metaDescription: clonedData.metaDescription,
            metaKeyword: clonedData.metaKeyword,
            web: clonedData.web ? JSON.stringify(clonedData.web) : undefined,
            app: clonedData.app ? JSON.stringify(clonedData.app) : undefined,
        };


        Object.entries(reqData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, value as string | Blob);
            }
        });

        console.log('The data value is in the add Edit List State is:', data);

        let response = await fetchApi('/config/createorupdatewisdompage', {
            method: 'POST',
            body: formData
        });
        if (response?.success) {
            dispatch(addEditWisdomConfigPageSuccess());
            dispatch(setWisdomConfigPage(null));
            dispatch(fetchWisdomConfigPage(null));
            return response;
        } else {
            const errorMsg = response?.data?.message ?? 'Something Went Wrong1!!';
            dispatch(addEditWisdomConfigPageSuccess(errorMsg));
            return rejectWithValue(errorMsg);
        }
    } catch (error: any) {
        const errorMsg = error?.message ?? 'Something Went Wrong!!';
        dispatch(addEditWisdomConfigPageFailure(errorMsg));
        return rejectWithValue(errorMsg);
    }
});

export const fetchWisdomConfigPage = createAsyncThunk<
    any,
    string | null,
    { state: RootState }
>(
    'wisdom/wisdomconfigpage',
    async (input, { dispatch, rejectWithValue, getState }) => {
        try {
            dispatch(fetchWisdomConfigPageStart());
            const response = await fetchApi(`/config/getwisdompageconfig`, { method: "GET" });
            if (response?.success) {
                dispatch(fetchWisdomConfigPageSuccess(response?.wisdomPageData));
                return response;
            } else {
                let errorMsg = response?.data?.message || "Something Went Wrong";
                dispatch(fetchWisdomConfigPageFailure(errorMsg));
                return rejectWithValue(errorMsg);
            }
        } catch (error: any) {
            let errorMsg = error?.message || 'Something Went Wrong';
            dispatch(fetchWisdomConfigPageFailure(errorMsg));
            return rejectWithValue(errorMsg);
        }
    }
);

const configSlice = createSlice({
    name: 'config',
    initialState,
    reducers: {
        fetchWisdomConfigPageStart(state) {
            state.wisdomPageConfigState.loading = true;
            state.wisdomPageConfigState.error = null;
        },
        fetchWisdomConfigPageSuccess(state, action) {
            state.wisdomPageConfigState.loading = false;
            state.wisdomPageConfigState.data = action.payload;
            state.wisdomPageConfigState.error = null;
        },
        fetchWisdomConfigPageFailure(state, action) {
            state.wisdomPageConfigState.loading = false;
            state.wisdomPageConfigState.error = action.payload;
        },
        setWisdomConfigPage(state, action) {
            state.wisdomPageConfigState.data = action.payload;
        },
        updateWisdomConfigPage(state, action) {
            const oldData = state.wisdomPageConfigState.data;
            const keyFirst = Object.keys(action.payload)[0];

            if (keyFirst.includes(".")) {
                const newData = { ...oldData };
                setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
                state.wisdomPageConfigState.data = newData;
            } else {
                state.wisdomPageConfigState.data = { ...oldData, ...action.payload }
            }
        },
        addEditWisdomConfigPageStart(state) {
            state.wisdomPageConfigState.loading = true;
            state.wisdomPageConfigState.error = null;
        },
        addEditWisdomConfigPageSuccess(state) {
            state.wisdomPageConfigState.loading = false;
            state.wisdomPageConfigState.error = null;
        },
        addEditWisdomConfigPageFailure(state, action) {
            state.wisdomPageConfigState.loading = false;
            state.wisdomPageConfigState.error = action.payload;
        },
    }
})

export const {
    addEditWisdomConfigPageStart,
    addEditWisdomConfigPageSuccess,
    addEditWisdomConfigPageFailure,
    fetchWisdomConfigPageStart,
    fetchWisdomConfigPageSuccess,
    fetchWisdomConfigPageFailure,
    setWisdomConfigPage,
    updateWisdomConfigPage,
} = configSlice.actions

export default configSlice.reducer