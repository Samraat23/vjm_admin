import { searchParamsCache } from '@/lib/searchparams';
import { SearchParams } from 'nuqs/parsers';
import React from 'react';
import { getCurrentEmployee } from '@/services/utlis/getCurrentEmployee';
import { getCurrentModulePermission } from '@/services/utlis/getCurrentModulePermission';
import EmployeeNotAllwoed from '@/components/not-allowed';
import PoojaListPage from './_components/pooja-list-page';
import PoojaEventListPage from './_components/pooja-list-page';

type PageProps = {
  searchParams: SearchParams;
};

export const metadata = {
  title: 'Dashboard : Yugrishi Pooja Event List'
};

export default async function Page({ searchParams }: PageProps) {
  searchParamsCache.parse(searchParams);
  const moduleId = `677f75d96ced725ddacb85d0`;
  const currentEmp = await getCurrentEmployee();
  if (!currentEmp) {
    return <div>No employee found. Please log in.</div>; // Handle missing employee case
  }

  const currentModulePermission = await getCurrentModulePermission(moduleId);

  if (!currentModulePermission) {
    return <EmployeeNotAllwoed />;
  }
  return (
    <PoojaEventListPage
      currentEmp={currentEmp}
      empPermissions={currentModulePermission}
    />
  );
}
