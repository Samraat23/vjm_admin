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
import * as XLSX from 'xlsx';
import {
  fetchFeaturedStoriesList,
  IFeaturedStories,
  setFeaturedStoriesListData
} from '@/redux/slices/news/featuredStoriesSlice';
import StoriesListTable from './list-tables';

type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee;
  empPermissions: TCurrentEmployeePermission;
};

export default function FeaturedStoriesListPage({
  currentEmp,
  empPermissions
}: TEmployeeListingPage) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    featuredStoriesList: {
      loading: storiesListLoading,
      data: storiesData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.featuredstories);

  useEffect(() => {
    dispatch(fetchFeaturedStoriesList({ page, pageSize }));
    dispatch(setFeaturedStoriesListData(null));
  }, [dispatch, page, pageSize]);

  const storiesList: IFeaturedStories[] = storiesData;

  const handleSearch = () => {
    if (!field || !keyword) {
      toast.warning(
        'Both Keyword and Field is required to Search with Keyword'
      );
    }
    dispatch(
      fetchFeaturedStoriesList({ page, pageSize, keyword, field, active })
    );
  };

  const handleExport = async () => {
    dispatch(
      fetchFeaturedStoriesList({
        page,
        pageSize,
        keyword,
        field,
        active,
        exportData: true
      })
    ).then((response: any) => {
      if (response?.error) {
        toast.error("Can't Export The Data Something Went Wrong");
      }
      const allStoriesList = response.payload?.featuredStoriesList;
      const fileType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      const fileName = 'stories_list';

      const ws = XLSX.utils.json_to_sheet(
        allStoriesList?.map((row: any) => {
          const id = row?._id || 'N/A';
          const active = row?.active || 'false';
          const storiesList = row?.title || 'N/A';
          const sequence = row?.sequence || `N/A`;

          return {
            ID: id,
            Title: storiesList,
            Active: active,
            Sequence: sequence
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
  };
  if (empPermissions?.permission?.view === false) {
    return (
      <EmployeeNotAllwoed
        cardTitle={'Access Denied'}
        cardDescription={'You do not have permission to view this page'}
        cardContent={
          'If you believe this is an error, please contact your administrator or support team.'
        }
      />
    );
  } else {
    return (
      <PageContainer scrollable>
        <div className="space-y-4">
          <div className="flex items-start justify-between">
            <Heading
              title={`Featured Stories List (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              <Button variant="default" onClick={handleExport}>
                Export All
              </Button>
              {empPermissions.permission.add ? (
                <Link
                  href={'/dashboard/news/featuredStories/add'}
                  className={buttonVariants({ variant: 'default' })}
                >
                  <Plus className="mr-2 h-4 w-4" /> Add New
                </Link>
              ) : (
                <EmployeeNotAllowedToAdd />
              )}
            </div>
          </div>
          <Separator />
          <StoriesListTable
            data={storiesList}
            totalData={totalCount}
            handleSearch={handleSearch}
          />
        </div>
      </PageContainer>
    );
  }
}
