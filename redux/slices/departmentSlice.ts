import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { RootState } from "../store";
import { fetchApi } from "@/services/utlis/fetchApi";
import { fetchEmployeeListSuccess } from "./employeeSlice";

export type IDepartment = BaseModel & {
    name?: string;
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
        data: null,
        loading: null,
        error: null,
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
        }
    }
})

export const { fetchDepartmentListStart, fetchDepartmentListSuccess, fetchDepartmentListFailure } = departmentSlice.actions
export default departmentSlice.reducer;