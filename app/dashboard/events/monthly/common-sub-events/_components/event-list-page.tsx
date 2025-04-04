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

import EventListTable from './list-tables';
import {
  fetchCommonSubEventList,
  ICommonSubEvent,
  setCommonSubEventListData
} from '@/redux/slices/events/utils/commonSubEventSlice';
import { fetchSingleMonthlyEventList } from '@/redux/slices/events/monthly/monthyEventSlice';

type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee;
  empPermissions: TCurrentEmployeePermission;
  eventId: any;
};

export default function EventListPage({
  currentEmp,
  empPermissions,
  eventId
}: TEmployeeListingPage) {
  console.log('The Event Id Value is:', eventId);
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    commonSubEventList: {
      loading: commonSubLoading,
      data: commonSubEventData = [],
      pagination: { totalCount }
    }
    // singleWisdomPodcastEpisode: { data: podcastData }
  } = useAppSelector((state) => state.commonSubEvent);

  // const {
  //   singleCommonSubEventState: { data }
  // } = useAppSelector((state) => state.commonSubEvent);

  const {
    singleMonthlyEventState: { data }
  } = useAppSelector((state) => state.monthlyEvents);

  console.log('data1', commonSubEventData);

  useEffect(() => {
    dispatch(fetchCommonSubEventList({ page, pageSize }));
    dispatch(setCommonSubEventListData(null));
    dispatch(fetchSingleMonthlyEventList(eventId));
  }, [page, pageSize, dispatch]);

  // You can safely assume `eData` is populated now
  const commonSubEventList: ICommonSubEvent[] = commonSubEventData;

  console.log('The podcast episode data value is:', commonSubEventList);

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
              title={`${data?.title} Sub Events (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              {empPermissions.permission.add ? (
                <Link
                  href={`/dashboard/events/monthly/common-sub-events/add?eventId=${eventId}`}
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
            data={commonSubEventList}
            totalData={totalCount}
            eventId={eventId}
          />
        </div>
      </PageContainer>
    );
  }
}
