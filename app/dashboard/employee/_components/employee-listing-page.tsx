'use client'
import { useEffect } from 'react';
import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import EmployeeTable from './employee-tables';
import { fetchEmployeeList, IEmployee } from '@/redux/slices/employeeSlice';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';

type TEmployeeListingPage = {};

export default function EmployeeListingPage({}: TEmployeeListingPage) {
  const dispatch = useAppDispatch();

  const {
    employeeListState: {
      loading,
      data: eData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.employee);

  console.log('The Loading value is:', loading);
  console.log('Fetched Employees:', eData);
  console.log('Total Count:', totalCount);

  useEffect(() => {
    dispatch(fetchEmployeeList());
  }, [dispatch]); // Ensure this is run only once when the component mounts

  // You can safely assume `eData` is populated now
  const employee: IEmployee[] = eData;

  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading
            title={`Employee (${totalCount})`}
            description=""
          />
          <Link
            href={'/dashboard/employee/add'}
            className={buttonVariants({ variant: 'default' })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </div>
        <Separator />
        <EmployeeTable data={employee} totalData={totalCount} />
      </div>
    </PageContainer>
  );
}
