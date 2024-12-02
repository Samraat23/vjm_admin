import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { RootState } from '../store';
import { fetchApi } from '@/services/utlis/fetchApi';

export type IEmployee = BaseModel & {
  _id?: string;
  name?: string;
  phone?: string;
  countryCode?: string;
  email?: string;
  department?: string;
  image?: File[];
  password?: string;
  role?: string;
  isVerified?: Boolean;
  bio?: string;
  status?: Boolean;
  permissionType?: string;
  last_login?: Date;
  createdBy?: IEmployee;
  // permissions,
};

const initialState = {
  employeeListState: {
    data: [],
    loading: false,
    error: null,
    pagination: {
      page: 1,
      pageSize: 10,
      totalCount: 0
    }
  } as PaginationState<IEmployee[]>,
  singleEmployeeState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEmployee | null>,
  currentEmployeeState: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEmployee | null>,
  changeEmployeePassword: {
    data: null,
    loading: null,
    error: null
  } as BaseState<IEmployee | null>
};

export const fetchEmployeeList = createAsyncThunk<
  any,
  { page?: number; pageSize?: number; department?: string } | void,
  { state: RootState }
>(
  'employee/fetchEmployeeList',
  async (input, { dispatch, rejectWithValue, getState }) => {
    try {
      console.log('Test1');
      const {page, pageSize} = input || {};
      dispatch(fetchEmployeeStart());
      const response = await fetchApi(`/employee/all?page=${page}&limit=${pageSize}`, { method: 'GET' });
      console.log('Test2');

      console.log('Response', response);
      console.log('Test3');

      // Check if the API response is valid and has the expected data
      if (response?.success) {
        console.log('Test4');

        dispatch(
          fetchEmployeeListSuccess({
            data: response.allEmployees,
            totalCount: response.totalCount
          })
        );
      } else {
        // Handle response with no status or an error
        throw new Error('No status or invalid response');
      }
    } catch (error: any) {
      const errorMsg = error?.message ?? 'Something Went Wrong!!';
      dispatch(fetchEmployeeFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  }
);

export const addEditEmployee = createAsyncThunk<
  any,
  string | null,
  { state: RootState }
>('employee/add', async (entityId, { dispatch, rejectWithValue, getState }) => {
  try {
    const {
      employee: {
        singleEmployeeState: { data }
      }
    } = getState();

    dispatch(addEditEmployeeStart());

    if (!data) {
      return rejectWithValue('Please Provide Details');
    }

    console.log("The Data value is:", data);

    let formData = new FormData();

    const reqData: any = {
      name: data.name,
      email: data.email,
      phone: data.phone,
      countryCode: data.countryCode,
      image: data.image,
      password: data.password,
      department: data.department,
      role: data.role,
      bio: data.bio,
      permissionType: data.permissionType
    };

    console.log("The req.Data value is:", reqData);

    formData.append('name', reqData.name);
    formData.append('email', reqData.email);
    formData.append('phone', reqData.phone);
    formData.append('countryCode', reqData.countryCode);
    formData.append('password', reqData.password);
    formData.append('department', reqData.department);
    formData.append('role', reqData.role);
    formData.append('bio', reqData.bio);
    formData.append('permissionType', reqData.permissionType);
    reqData.image.forEach((file: File) => {
      console.log("The file value is:", file);
      formData.append('image', file);
    });

    let response;
    if (!entityId) {
      response = await fetchApi('/employee/create', {
        method: 'POST',
        body: formData
      });
    } else {
      response = await fetchApi('/employee/update', {
        method: 'PUT',
        body: formData
      });
    }

    if (response?.success) {
      dispatch(addEditEmployeeSuccess());
      dispatch(fetchEmployeeList());
    } else {
      const errorMsg = response?.data?.message ?? 'Something Went Wrong!!';
      dispatch(addEditEmployeeFailure(errorMsg));
      return rejectWithValue(errorMsg);
    }
  } catch (error: any) {
    const errorMsg = error?.message ?? 'Something Went Wrong!!';
    dispatch(addEditEmployeeFailure(errorMsg));
    return rejectWithValue(errorMsg);
  }
});

const employeeSlice = createSlice({
  name: 'employee',
  initialState,
  reducers: {
    fetchEmployeeStart(state) {
      state.employeeListState.loading = true;
      state.employeeListState.error = null;
    },
    fetchEmployeeListSuccess(state, action) {
      console.log('action payload', action.payload);
      state.employeeListState.loading = false;
      const { data, totalCount } = action.payload;
      state.employeeListState.data = data;
      state.employeeListState.pagination.totalCount = totalCount;
      state.employeeListState.error = null;
    },
    fetchEmployeeFailure(state, action) {
      state.employeeListState.loading = false;
      state.employeeListState.error = action.payload;
    },
    setEmployeeData(state, action) {
      state.singleEmployeeState.data = action.payload;
    },
    updateEmployeeData(state, action) {
      const oldData = state.singleEmployeeState.data;
      state.singleEmployeeState.data = { ...oldData, ...action.payload };
    },
    addEditEmployeeStart(state) {
      state.singleEmployeeState.loading = true;
      state.singleEmployeeState.error = null;
    },
    addEditEmployeeSuccess(state) {
      state.singleEmployeeState.loading = false;
      state.singleEmployeeState.error = null;
    },
    addEditEmployeeFailure(state, action) {
      state.singleEmployeeState.loading = false;
      state.singleEmployeeState.error = action.payload;
    }
  }
});

export const {
  fetchEmployeeStart,
  fetchEmployeeListSuccess,
  fetchEmployeeFailure,
  addEditEmployeeStart,
  addEditEmployeeSuccess,
  addEditEmployeeFailure,
  setEmployeeData,
  updateEmployeeData
} = employeeSlice.actions;

export default employeeSlice.reducer;
