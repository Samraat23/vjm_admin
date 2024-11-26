'use client';
import { useEffect } from 'react';
import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import {
  fetchDepartmentList,
  IDepartment,
  setDepartmentData
} from '@/redux/slices/departmentSlice';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import DepartmentTable from './department-table';

type TEmployeeListingPage = {};

export default function DepartmentListingPage({}: TEmployeeListingPage) {
  const dispatch = useAppDispatch();

  const {
    departmentListState: {
      loading,
      data: dData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.department);

  console.log('The Loading value is:', loading);
  console.log('Fetched Department:', dData);
  console.log('Total Count:', totalCount);

  useEffect(() => {
    dispatch(fetchDepartmentList());
    dispatch(setDepartmentData(null));
  }, [dispatch]); // Ensure this is run only once when the component mounts

  // You can safely assume `dData` is populated now
  const department: IDepartment[] = dData;

  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading title={`Deparment (${totalCount})`} description="" />
          <Link
            href={'/dashboard/department/add'}
            className={buttonVariants({ variant: 'default' })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </div>
        <Separator />
        <DepartmentTable data={department} totalData={totalCount} />
      </div>
    </PageContainer>
  );
}
