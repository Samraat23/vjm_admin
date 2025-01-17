'use client';
import { useEffect } from 'react';
import PageContainer from '@/components/layout/page-container';
import { Button, buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { useSearchParams } from 'next/navigation';

import EmployeeNotAllwoed from '@/components/not-allowed';
import { TCurrentEmployee, TCurrentEmployeePermission } from '@/types/globals';
import EmployeeNotAllowedToAdd from '@/components/not-allowed-add';
import { toast } from 'sonner';
import * as XLSX from "xlsx";
import { fetchTagList, ITag, setTagData } from '@/redux/slices/tagsSlice';
import TagsTable from './tags-tables';



type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee
  empPermissions: TCurrentEmployeePermission
};

export default function TagsListPage({ currentEmp, empPermissions }: TEmployeeListingPage) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';

  const page = parseInt(searchParams.get("page") ?? '1', 10);
  const pageSize = parseInt(searchParams.get("limit") ?? '5', 10);
  const moduleId = '673f04ecd8f4b9fe9a44598a';

  const {
    tagListState: {
      loading: tagListLoading,
      data: tData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);


  // UseEffect To fetch the Employee Permission
  // useEffect(() => {
  //   dispatch(fetchCurrentModulePermission(moduleId));
  // }, [])

  useEffect(() => {
    dispatch(fetchTagList({ page, pageSize }));
    dispatch(setTagData(null));
  }, [page, pageSize]);

  // You can safely assume `eData` is populated now
  const tags: ITag[] = tData;

  const handleSearch = () => {
    if ((!field && keyword) || (!keyword && field)) {
      alert('Both keyword and field is required to search with keyword');
    }
    dispatch(fetchTagList({ page, pageSize, keyword, field, active }));
  }

  const handleExport = async () => {
    console.log("The Handle Export Button is Clicked");
    dispatch(fetchTagList({ page, pageSize, keyword, field, active, exportData: true })).then((response: any) => {
      console.log("The handleExport Response Value is:", response);
      if (response?.error) {
        toast.error("Can't Export The Data Something Went Wrong")
      }
      const allTag = response.payload?.TagsData;
      const fileType = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      const fileName = 'tags_list';

      const ws = XLSX.utils.json_to_sheet(
        allTag?.map((row: any) => {
          const id = row?._id || 'N/A';
          const active = row?.active || 'false';
          const createdAt = row?.createdAt
            ? new Date(row.createdAt).toLocaleDateString('en-GB', { hour12: false })
            : 'N/A';
          const updatedAt = row?.updatedAt
            ? new Date(row.updatedAt).toLocaleDateString('en-GB', { hour12: false })
            : 'N/A';
          const tagName = row?.name || 'N/A';
          const tagSlug = row?.slug || 'N/A';


          return {
            ID: id,
            Name: tagName,
            Slug: tagSlug,
            Active: active,
            Created_At: createdAt,
            Updated_At: updatedAt,
          };
        })
      );

      const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });

      const data = new Blob([excelBuffer], { type: fileType });
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName + fileExtension;
      a.click();
    });

  }
  if (empPermissions?.permission?.view === false) {
    return (
      <EmployeeNotAllwoed cardTitle={"Access Denied"} cardDescription={"You do not have permission to view this page"} cardContent={"If you believe this is an error, please contact your administrator or support team."} />
    );
  } else {
    return (
      <PageContainer scrollable>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <Heading title={`Tags List (${totalCount})`} description="" />
            <div className='flex gap-5'>
              <Button variant="default"
                onClick={handleExport}
              >
                Export All
              </Button>
              {empPermissions.permission.add ? <Link
                href={'/dashboard/tags/add'}
                className={buttonVariants({ variant: 'default' })}
              >
                <Plus className="mr-2 h-4 w-4" /> Add New
              </Link> :
                <EmployeeNotAllowedToAdd />
              }
            </div>


          </div>
          <Separator />
          <TagsTable data={tags} totalData={totalCount} handleSearch={handleSearch} />
        </div>
      </PageContainer>
    );
  }
}
