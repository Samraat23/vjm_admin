'use client';
import * as React from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import PageContainer from '@/components/layout/page-container';
import {
  updateEmployeeData,
  setEmployeeData,
  IEmployee,
  addEditEmployee
} from '@/redux/slices/employeeSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { FileUploader } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CusomDropdown';
import CustomRadioSelector from '@/utils/CustomRadioSelector';
import { handleReduxResponse } from '@/utils/HandleReduxResponse';
import { useEffect } from 'react';
import { fetchDepartmentList } from '@/redux/slices/departmentSlice';
import { useParams, useSearchParams } from 'next/navigation';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Name must be at least 2 characters.'
  }),
  department: z.string({
    required_error: 'Please select a Department.'
  }),
  email: z.string().email({
    message: 'Please enter a valid email address.'
  }),
  phone: z.string().min(10, {
    message: 'Please enter a valid number'
  }),
  bio: z.string().min(10, {
    message: 'Please enter a valid bio'
  }),
  countryCode: z.string().min(2, {
    message: 'Please enter a valid Country Code'
  }),
  password: z.string().min(8, 'Password must be at least 8 characters'),
    // .refine(
    //   (data) => /[a-z]/.test(data),
    //   'Password must contain at least one lowercase letter'
    // )
    // .refine(
    //   (data) => /[A-Z]/.test(data),
    //   'Password must contain at least one uppercase letter'
    // )
    // .refine(
    //   (data) => /[0-9]/.test(data),
    //   'Password must contain at least one number'
    // )
    // .refine(
    //   (data) => /[!@#$%^&*(),.?":{}|<>]/.test(data),
    //   'Password must contain at least one special character'
    // ),
  // image: z.array(z.instanceof(File)).min(1, {
  //   message: 'Please add Profile pic'
  // }),
  permissionType: z.enum(['default', 'custom'], {
    required_error: 'Please select a PermissionType'
  }),
  role: z.enum(['admin', 'employee'], {
    required_error: 'Please select a Role.'
  })
});

export default function EmployeeForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const {
    singleEmployeeState: { loading, data: eData = [] }
  } = useAppSelector((state) => state.employee);
  const {
    departmentListState: {
      loading: departmentListLoading,
      data: departmentData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.department);
  const [files, setFiles] = React.useState<File[]>([]);
  console.log(files, 'this is usestate file');
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      department: '',
      email: '',
      phone: '',
      bio: '',
      countryCode: '',
      password: '',
      permissionType: 'default',
      role: 'employee'
    }
  });


  console.log("The Employee Data value is:", eData);
  // Handle Input Change
  const handleInputChange = (e: any) => {
    console.log("The handleInputChagne is Called:", e)
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateEmployeeData({
        [name]:
          type === 'file'
            ? files?.[0]
            : type === 'checkbox'
            ? checked
            : type === 'number'
            ? Number(value)
            : value
      })
    );
  };

  // Handle Dropdown Change
  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    dispatch(
      updateEmployeeData({ [name]: value }) // .then(handleReduxResponse());
    );
  };

  // Handle File Change

  // const handleFileUpload = async (files: File[]) => {
  // };
  useEffect(() => {
    if (files.length > 0) {
      dispatch(updateEmployeeData({ image: files }));
    }
  }, [files]);

  function onSubmit() {
    dispatch(addEditEmployee(entityId));
  }

  useEffect(() => {
    dispatch(fetchDepartmentList({page: 1, pageSize: 1000}));
  }, []);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Employee Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <CustomTextField
                  name="name"
                  control={form.control}
                  label="Name"
                  placeholder="Enter your name"
                  value={(eData as IEmployee)?.name}
                  onChange={handleInputChange}
                />

                {/* Department Select */}
                <CustomDropdown
                  control={form.control}
                  label="Department"
                  name="department"
                  loading={departmentListLoading ?? false}
                  data={departmentData}
                  placeholder="Select a Department"
                  onChange={handleDropdownChange}
                />

                <CustomTextField
                  name="email"
                  control={form.control}
                  label="Email"
                  placeholder="Enter your email"
                  onChange={handleInputChange}
                  type="email"
                />

                <CustomTextField
                  name="phone"
                  control={form.control}
                  label="Phone"
                  placeholder="Enter your phone"
                  onChange={handleInputChange}
                  type="tel"
                />

                <CustomTextField
                  name="countryCode"
                  control={form.control}
                  label="Country Code"
                  placeholder="Enter your Country Code"
                  onChange={handleInputChange}
                />

                <CustomTextField
                  name="password"
                  control={form.control}
                  label="Password"
                  placeholder="Enter your Password"
                  onChange={handleInputChange}
                  type="password"
                />

                {/* Permission Type Select */}
                <CustomDropdown
                  control={form.control}
                  label="Permission Type"
                  name="permissionType"
                  data={[
                    { name: 'Default', _id: 'default' },
                    { name: 'Custom', _id: 'custom' }
                  ]}
                  placeholder="Select a Permission Type"
                  onChange={handleDropdownChange}
                />

                {/* Radio Selector */}
                <CustomRadioSelector
                  name="role"
                  control={form.control}
                  // value = {'admin'}
                  label="Role"
                  options={[
                    { value: 'admin', label: 'Admin' },
                    { value: 'employee', label: 'Employee' }
                  ]}
                  onChange={handleDropdownChange}
                />
              </div>

              <CustomTextField
                label="Bio"
                name="bio"
                control={form.control}
                placeholder="Enter a brief bio"
                onChange={handleInputChange}
                multiple={true}
              />

              <FormItem className="space-y-3">
                <FormLabel>Profile</FormLabel>
                <FileUploader
                  value={files}
                  onValueChange={setFiles}
                  // onUpload={handleInputChange}
                  accept={{ 'image/*': [] }}
                  // maxFiles={2}
                  maxSize={1024 * 1024 * 2}
                  // multiple
                />
              </FormItem>

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
