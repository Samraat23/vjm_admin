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
import {
  fetchWisdomCategoryList,
  fetchWisdomPodcastEpisodeList,
  IWisdomPodcastEpisode,
  setWisdomPodcastEpisodeData
} from '@/redux/slices/wisdomSlice';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
import EventListTable from './list-tables';
import {
  fetchCustomEventList,
  ICustomEvent,
  setCustomEventListData
} from '@/redux/slices/events/custom/customEventSlice';

type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee;
  empPermissions: TCurrentEmployeePermission;
};

export default function EventListPage({
  currentEmp,
  empPermissions
}: TEmployeeListingPage) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';
  const eventType = searchParams.get('type') || '';

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    customEventList: {
      loading: customEventLoading,
      data: customEventsData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.customEvents);

  useEffect(() => {
    dispatch(fetchCustomEventList({ page, pageSize, eventType }));
    dispatch(setCustomEventListData(null));
  }, [page, pageSize, eventType]);

  // You can safely assume `eData` is populated now
  const customEventList: ICustomEvent[] = customEventsData;

  const handleSearch = () => {
    if (!keyword || !field) {
      toast.warning(
        'Both Keyword and Field is required to Search with Keyword'
      );
    }
    dispatch(
      fetchCustomEventList({
        page,
        pageSize,
        keyword,
        field,
        active,
        eventType
      })
    );
  };

  const handleExport = async () => {
    dispatch(
      fetchCustomEventList({
        page,
        pageSize,
        keyword,
        field,
        active,
        eventType,
        exportData: true
      })
    ).then((response: any) => {
      if (response?.error) {
        toast.error("Can't Export The Data Something Went Wrong");
      }
      const allCustomEventList = response.payload?.customEventList;
      const fileType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      const fileName = 'custom_events_lists';

      const ws = XLSX.utils.json_to_sheet(
        allCustomEventList?.map((row: any) => {
          const id = row?._id || 'N/A';
          const active = row?.active || 'false';
          const createdAt = row?.createdAt
            ? new Date(row.createdAt).toLocaleDateString('en-GB', {
                hour12: false
              })
            : 'N/A';
          const updatedAt = row?.updatedAt
            ? new Date(row.updatedAt).toLocaleDateString('en-GB', {
                hour12: false
              })
            : 'N/A';
          const wisdomPodcastEpisodeName = row?.name || 'N/A';
          const wisdomPodcastEpisodeSlug = row?.slug || 'N/A';
          const sequence = row?.sequence || `N/A`;

          return {
            ID: id,
            Name: wisdomPodcastEpisodeName,
            Slug: wisdomPodcastEpisodeSlug,
            Active: active,
            Sequence: sequence,
            MetaTitle: row?.metaTitle,
            MetaDescription: row?.metaDescription,
            MetaKeyword: row?.metaKeywords,
            Created_At: createdAt,
            Updated_At: updatedAt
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
              title={`Custom ${
                eventType?.charAt(0)?.toUpperCase() + eventType?.slice(1)
              } Events (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              <Button variant="default" onClick={handleExport}>
                Export All
              </Button>
              {empPermissions.permission.add ? (
                <Link
                  href={`/dashboard/events/custom/list/add?type=${eventType}`}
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
          <EventListTable
            data={customEventList}
            totalData={totalCount}
            handleSearch={handleSearch}
            eventType={eventType}
          />
        </div>
      </PageContainer>
    );
  }
}
