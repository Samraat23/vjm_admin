import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { BaseModel, BaseState, PaginationState } from '@/types/globals';
import { RootState } from '../store';
import { fetchApi } from '@/services/utlis/fetchApi';

export type IWisdomCategory = BaseModel & {
    name?: string;
    slug?: string;
    metaTitle?: string;
    metaDescription?: string;
    metaKeyword?: string;
    sequence?: number;
    banner_image?: File[];
    logo_image?: File[];
    thumbnail_image?: File[];
    web?: {
        title: {
            en: string;
            hi: string;
        };
        description: {
            en?: string;
            hi?: string;
        };
        shortDescription: {
            en?: string;
            hi?: string;
        };
        active: boolean;
    };
    app?: {
        title: {
            en: string;
            hi: string;
        };
        description: {
            en?: string;
            hi?: string;
        };
        shortDescription: {
            en?: string;
            hi?: string;
        };
        active: boolean;
    };
};

function setNestedProperty(obj: any, path: string, value: any) {
    const keys = path.split('.');
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        if (!current[key]) {
            current[key] = {};
        }
        current = current[key];
    }

    current[keys[keys.length - 1]] = value;
}

const initialState = {
    wisdomCategoryList: {
        data: [],
        loading: false,
        error: null,
        pagination: {
            page: 1,
            pageSize: 10,
            totalCount: 0
        }
    } as PaginationState<IWisdomCategory[]>,
    singleWisdomCategoryState: {
        data: null,
        loading: null,
        error: null
    } as BaseState<IWisdomCategory | null>,
    currentWisdomCategoryState: {
        data: null,
        loading: null,
        error: null
    } as BaseState<IWisdomCategory | null>
};

export const fetchWisdomCategoryList = createAsyncThunk<
    any,
    { page?: number; pageSize?: number; keyword?: string; field?: string; active?: string; exportData?: boolean } | void,
    { state: RootState }
>(
    'wisdom/fetchWisdomCategoryList',
    async (input, { dispatch, rejectWithValue, getState }) => {
        try {
            const { page, pageSize, keyword, field, active, exportData } = input || {};

            console.log("The Slice Input Value is:", input);



            dispatch(fetchWisdomCategoryListStart());
            const response = await fetchApi(
                `/wisdom/category/all?page=${page}&limit=${pageSize}&field=${field || ""}&text=${keyword || ""}&active=${active || ""}&exportData=${exportData || false}`,
                { method: 'GET' }
            );

            console.log("The API response Value is:", response);
            if (response?.success) {
                if (!input?.exportData) {
                    dispatch(
                        fetchWisdomCategoryListSuccess({
                            data: response.wisdomCategoryList,
                            totalCount: response.totalWisodmCategory,
                        })
                    );
                } else {
                    dispatch(fetchWisdomCategoryLoading(false));
                }

                // Always return the response data
                return response;
            } else {
                throw new Error('No status or invalid response');
            }
        } catch (error: any) {
            const errorMsg = error?.message ?? 'Something Went Wrong!!';
            dispatch(fetchWisdomCategoryListFailure(errorMsg));
            return rejectWithValue(errorMsg);
        }
    }
);

export const addEditWisdomCategory = createAsyncThunk<
    any,
    string | null,
    { state: RootState }
>('wisdom/add', async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
        const {
            wisdom: {
                singleWisdomCategoryState: { data }
            }
        } = getState();

        dispatch(addEditWisdomCategoryStart());

        if (!data) {
            return rejectWithValue('Please Provide Details');
        }

        const formData = new FormData();
        const reqData: any = {
            name: data.name,
            slug: data.slug,
            metaTitle: data.metaTitle,
            metaDescription: data.metaDescription,
            web: data.web ? JSON.stringify(data.web) : undefined,
            app: data.app ? JSON.stringify(data.app) : undefined,
            logo_image: data.logo_image,
            banner_image: data.banner_image,
            active: data.active,
            thumbnail_image: data.thumbnail_image,
        };

        Object.entries(reqData).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                formData.append(key, value as string | Blob);
            }
        });

        console.log('The data value is in the add Edit Category State is:', data);

        let response;
        if (!entityId) {
            response = await fetchApi('/wisdom/category/create', {
                method: 'POST',
                body: formData
            });
        } else {
            response = await fetchApi(`/wisdom/category/update/${entityId}`, {
                method: 'PUT',
                body: formData
            });
        }

        if (response?.success) {
            dispatch(addEditWisdomCategorySuccess());
            dispatch(fetchWisdomCategoryList());
            return response;
        } else {
            const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
            dispatch(addEditWisdomCategoryFailer(errorMsg));
            return rejectWithValue(errorMsg);
        }
    } catch (error: any) {
        const errorMsg = error?.message ?? 'Something Went Wrong!!';
        dispatch(addEditWisdomCategoryFailer(errorMsg));
        return rejectWithValue(errorMsg);
    }
});

export const fetchSingleWisdomCategory = createAsyncThunk<
    any,
    string | null,
    { state: RootState }
>(
    'category/getsinglecategory',
    async (entityId, { dispatch, rejectWithValue, getState }) => {
        try {
            dispatch(fetchSingleWisdomCategoryStart());
            const response = await fetchApi(`/wisdom/category/get/${entityId}`, {
                method: 'GET'
            });
            if (response?.success) {
                dispatch(fetchSingleWisdomCategorySuccess(response.categoryData));
                return response;
            } else {
                let errorMsg = response?.data?.message || 'Something Went Wrong';
                dispatch(fetchSingleWisdomCategoryFailure(errorMsg));
                return rejectWithValue(errorMsg);
            }
        } catch (error: any) {
            let errorMsg = error?.message || 'Something Went Wrong';
            dispatch(fetchSingleWisdomCategoryFailure(errorMsg));
            return rejectWithValue(errorMsg);
        }
    }
);

const wisdomSlice = createSlice({
    name: 'wisdom',
    initialState,
    reducers: {
        fetchWisdomCategoryListStart(state) {
            state.wisdomCategoryList.loading = true;
            state.wisdomCategoryList.error = null;
        },
        fetchWisdomCategoryListSuccess(state, action) {
            state.wisdomCategoryList.loading = false;
            const { data, totalCount } = action.payload;
            console.log('The data and Total Count value is:', data, totalCount);
            state.wisdomCategoryList.data = data;
            state.wisdomCategoryList.pagination.totalCount = totalCount;
            state.wisdomCategoryList.error = null;
        },
        fetchWisdomCategoryListFailure(state, action) {
            state.wisdomCategoryList.loading = false;
            state.wisdomCategoryList.error = action.payload;
        },
        fetchWisdomCategoryLoading(state, action) {
            state.wisdomCategoryList.loading = action.payload;
        },
        fetchSingleWisdomCategoryStart(state) {
            state.singleWisdomCategoryState.loading = true;
            state.singleWisdomCategoryState.error = null;
        },
        fetchSingleWisdomCategorySuccess(state, action) {
            state.singleWisdomCategoryState.loading = false;
            state.singleWisdomCategoryState.data = action.payload;
            state.singleWisdomCategoryState.error = null;
        },
        fetchSingleWisdomCategoryFailure(state, action) {
            state.singleWisdomCategoryState.loading = false;
            state.singleWisdomCategoryState.error = action.payload;
        },


        addEditWisdomCategoryStart(state) {
            state.singleWisdomCategoryState.loading = true;
            state.singleWisdomCategoryState.error = null;
        },
        addEditWisdomCategorySuccess(state) {
            state.singleWisdomCategoryState.loading = false;
            state.singleWisdomCategoryState.error = null;
        },
        addEditWisdomCategoryFailer(state, action) {
            state.singleWisdomCategoryState.loading = false;
            state.singleWisdomCategoryState.error = action.payload;
        },
        setWisdomCategoryData(state, action) {
            state.singleWisdomCategoryState.data = action.payload;
        },
        updateWisdomCategoryData(state, action) {
            console.log(
                'The action.payload value is:',
                action.payload,
                Object.keys(action.payload)
            );

            const oldData = state.singleWisdomCategoryState.data;
            const keyFirst = Object.keys(action.payload)[0];
            console.log('keyFirst: ', keyFirst);

            if (keyFirst.includes('.')) {
                const propertiesArr = keyFirst.split('.');
                const newData = { ...oldData };

                setNestedProperty(newData, keyFirst, action.payload[keyFirst]);
                state.singleWisdomCategoryState.data = newData;
            } else {
                state.singleWisdomCategoryState.data = {
                    ...oldData,
                    ...action.payload
                };
            }
        }
    }
});

export const {
    fetchWisdomCategoryListStart,
    fetchWisdomCategoryListSuccess,
    fetchWisdomCategoryListFailure,
    addEditWisdomCategoryStart,
    addEditWisdomCategorySuccess,
    addEditWisdomCategoryFailer,
    setWisdomCategoryData,
    updateWisdomCategoryData,
    fetchSingleWisdomCategoryStart,
    fetchSingleWisdomCategorySuccess,
    fetchSingleWisdomCategoryFailure,
    fetchWisdomCategoryLoading
} = wisdomSlice.actions;
export default wisdomSlice.reducer;
