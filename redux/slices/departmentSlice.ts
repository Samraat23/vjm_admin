import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { fetchApi } from "@/services/utlis/fetchApi";

export type IDepartment = BaseModel & {
    name?: string;
    modulePermissionsList?: ModulePermission[],
}

export type ModulePermission = {
    add?: boolean;
    view?: boolean;
    edit?: boolean;
    delete?: boolean;
    download?: boolean;
}

const initialState = {
    departmentListState: {
        data: [],
        loading: false,
        error: null,
        pagination: {
            page: 1,
            pageSize: 10,
            totalCount: 0,
        }
    } as PaginationState<IDepartment[]>,
    singelDepartmentState: {
        data: { name: '', modulePermissionsList: [] },
        loading: null,
        error: null,
        modulePermissions: []
    } as BaseState<IDepartment | null>,
}

export const fetchDepartmentList = createAsyncThunk<any, { page?: number, pageSize?: number } | void, { state: RootState }>(
    'department/fetchDepartmentList', async (input, { dispatch, rejectWithValue, getState }) => {
        try {
            dispatch(fetchDepartmentListStart());
            const response = await fetchApi("/department/all", { method: "GET" });
            console.log("The response value of department is:", response);

            if (response?.success) {
                dispatch(fetchDepartmentListSuccess({ data: response.allDepartmentList, totalCount: response.totalDepartment }))
            } else {
                throw new Error("No status or invalid response");
            }
        } catch (error: any) {
            const errorMsg = error?.message ?? "Something Went Wrong!!";
            dispatch(fetchDepartmentListFailure(errorMsg));
            return rejectWithValue(errorMsg)
        }
    }
)

export const addEditDepartment = createAsyncThunk<any, string | null, { state: RootState }>("department/addedit", async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
        const { department: { singelDepartmentState: { data } } } = getState();

        dispatch(addEditDepartmentStart());
        if (!data) {
            return rejectWithValue("Please Provide Details");
        }

        console.log("The value of the data is:", data);
        let response;
        if (!entityId) {
            response = await fetchApi('/department/create', { method: "POST", body: data })
        } else {
            response = await fetchApi(`/department/update/${entityId}`, { method: "PUT", body: data })
        }

        if (response?.success) {
            dispatch(addEditDepartmentSuccess());
            dispatch(fetchDepartmentList());
            return response;
        } else {
            const errorMsg = response?.data?.message ?? "Something Went Wrong";
            dispatch(addEditDepartmentFailure(errorMsg));
            return rejectWithValue(errorMsg);
        }

    } catch (error: any) {
        let errorMsg = error?.message || "Something Went Wrong";
        dispatch(addEditDepartmentFailure(errorMsg));
        return rejectWithValue(errorMsg);
    }
})

export const fetchSingleDepartment = createAsyncThunk<any, string | null, { state: RootState }>("department/getsingledepartment", async (entityId, { dispatch, rejectWithValue, getState }) => {
    try {
        dispatch(fetchSingleDepartmentStart());
        const response = await fetchApi(`/department/get/${entityId}`, { method: "GET" });
        console.log("the fetchsingledepartment slice value is:", response.departmentData);
        if (response?.success) {
            dispatch(fetchSingleDepartmentSuccess(response.departmentData));
            return response;
        } else {
            let errorMsg = response?.data?.message || "Something Went Wrong";
            dispatch(fetchSingleDepartmentFailure(errorMsg));
            return rejectWithValue(errorMsg);
        }
    } catch (error: any) {
        let errorMsg = error?.message || "Something Went Wrong";
        dispatch(fetchSingleDepartmentFailure(errorMsg));
        return rejectWithValue(errorMsg);
    }
})


const departmentSlice = createSlice({
    name: 'department',
    initialState,
    reducers: {
        fetchDepartmentListStart(state) {
            state.departmentListState.loading = true;
            state.departmentListState.error = null;
        },
        fetchDepartmentListSuccess(state, action) {
            console.log("The action Department payload is:", action.payload);
            state.departmentListState.loading = false;
            const { data, totalCount } = action.payload;
            state.departmentListState.data = data;
            state.departmentListState.pagination.totalCount = totalCount;
            state.departmentListState.error = null;
        },
        fetchDepartmentListFailure(state, action) {
            state.departmentListState.loading = false;
            state.departmentListState.error = action.payload
        },
        // For HandleInput Change
        setDepartmentData(state, action) {
            state.singelDepartmentState.data = action.payload;
        },
        updateDepartmentData(state, action) {
            const oldData = state.singelDepartmentState.data;
            console.log("The Olddata value is:", oldData, action.payload)
            state.singelDepartmentState.data = { ...oldData, ...action.payload }
        },
        addEditDepartmentStart(state) {
            state.singelDepartmentState.loading = true;
            state.singelDepartmentState.error = null;
        },
        addEditDepartmentSuccess(state) {
            state.singelDepartmentState.loading = false;
            state.singelDepartmentState.error = null;
        },
        addEditDepartmentFailure(state, action) {
            state.singelDepartmentState.loading = false;
            state.singelDepartmentState.error = action.payload;
        },
        fetchSingleDepartmentStart(state) {
            state.singelDepartmentState.loading = true;
            state.singelDepartmentState.error = null;
        },
        fetchSingleDepartmentSuccess(state, action) {
            state.singelDepartmentState.loading = false;
            state.singelDepartmentState.data = action.payload;
            state.singelDepartmentState.error = null;
        },
        fetchSingleDepartmentFailure(state, action) {
            state.singelDepartmentState.loading = false;
            state.singelDepartmentState.error = action.payload;
        },
    }
})

export const { fetchDepartmentListStart, fetchDepartmentListSuccess, fetchDepartmentListFailure, setDepartmentData, updateDepartmentData, addEditDepartmentStart, addEditDepartmentSuccess, addEditDepartmentFailure, fetchSingleDepartmentStart, fetchSingleDepartmentSuccess, fetchSingleDepartmentFailure } = departmentSlice.actions
export default departmentSlice.reducer;