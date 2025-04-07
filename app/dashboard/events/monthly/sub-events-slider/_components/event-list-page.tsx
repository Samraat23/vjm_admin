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
  fetchSliderSubEventList,
  IEventSubSlider,
  setSliderSubEventListData
} from '@/redux/slices/events/utils/subEventSliderSlice';
import { fetchSingleMonthlySubEventList } from '@/redux/slices/events/monthly/monthlySubEventSlice';

type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee;
  empPermissions: TCurrentEmployeePermission;
  subEventId: any;
  eventId: any;
};

export default function EventListPage({
  currentEmp,
  empPermissions,
  subEventId,
  eventId
}: TEmployeeListingPage) {
  console.log('The Event Id Value is:', subEventId);
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    sliderSubEventList: {
      loading: sliderSubEventLoading,
      data: sliderSubEventData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.sliderSubEvents);

  const {
    singleMonthlySubEventState: { data }
  } = useAppSelector((state) => state.monthlySubEvents);

  console.log('The Data value is:', data);

  useEffect(() => {
    dispatch(fetchSliderSubEventList({ page, pageSize, subEventId }));
    dispatch(setSliderSubEventListData(null));
    dispatch(fetchSingleMonthlySubEventList(subEventId));
  }, [page, pageSize]);

  // You can safely assume `eData` is populated now
  const sliderSubEventList: IEventSubSlider[] = sliderSubEventData;

  console.log('The podcast episode data value is:', sliderSubEventList);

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
              title={`${data?.name} Sub Slider (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              {empPermissions.permission.add ? (
                <Link
                  href={`/dashboard/events/monthly/sub-events-slider/add?subEventId=${subEventId}&eventId=${data?.eventId}`}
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
            data={sliderSubEventList}
            totalData={totalCount}
            subEventId={subEventId}
          />
        </div>
      </PageContainer>
    );
  }
}
