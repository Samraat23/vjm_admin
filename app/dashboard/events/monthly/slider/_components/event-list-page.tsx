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
  fetchSingleWisdomPodcastEpisodeList,
  fetchWisdomCategoryList,
  fetchWisdomPodcastEpisodeList,
  IWisdomPodcastEpisode,
  setWisdomPodcastEpisodeData
} from '@/redux/slices/wisdomSlice';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
import EventListTable from './list-tables';
import {
  fetchSliderEventList,
  IEventSlider,
  setSliderEventListData
} from '@/redux/slices/events/utils/eventSliderSlice';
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
    sliderEventList: {
      loading: sliderEventLoading,
      data: sliderEventData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.sliderEvents);

  const {
    singleMonthlyEventState: { data }
  } = useAppSelector((state) => state.monthlyEvents);

  console.log('The Data value is:', data);

  useEffect(() => {
    dispatch(fetchSliderEventList({ page, pageSize }));
    dispatch(setSliderEventListData(null));
    dispatch(fetchSingleMonthlyEventList(eventId));
  }, [page, pageSize]);

  // You can safely assume `eData` is populated now
  const sliderEventList: IEventSlider[] = sliderEventData;

  console.log('The podcast episode data value is:', sliderEventList);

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
              title={`${data?.title} Slider (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              {empPermissions.permission.add ? (
                <Link
                  href={`/dashboard/events/monthly/slider/add?eventId=${eventId}`}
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
            data={sliderEventList}
            totalData={totalCount}
            eventId={eventId}
          />
        </div>
      </PageContainer>
    );
  }
}
