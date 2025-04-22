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
  fetchEventFaqList,
  IEventFaq,
  setEventFaqListData
} from '@/redux/slices/events/annually/utils/annuallyFaqSlice';
import {
  fetchSingleAnnuallyEventList,
  IAnnuallyEvent
} from '@/redux/slices/events/annually/utils/annuallyEventSlice';
import {
  fetchAnnuallySectionList,
  IAnnuallySection,
  setAnnuallySectionData
} from '@/redux/slices/events/annually/utils/sectionEventSlice';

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
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    annuallySectionList: {
      loading: sectionLoading,
      data: sectionListData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.annuallySections);

  const {
    singleAnnuallyEventState: { data }
  } = useAppSelector((state) => state.annuallyEvents);

  useEffect(() => {
    dispatch(fetchAnnuallySectionList({ page, pageSize, eventId }));
    dispatch(setAnnuallySectionData(null));
    dispatch(fetchSingleAnnuallyEventList(eventId));
  }, [page, pageSize, eventId]);

  // You can safely assume `eData` is populated now
  const eventSectionList: IAnnuallySection[] = sectionListData;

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
              title={`${data?.name} Section List (${totalCount})`}
              description=""
            />
            <div className="flex gap-5">
              {empPermissions.permission.add ? (
                <Link
                  href={`/dashboard/events/annually/section/add?eventId=${eventId}`}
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
            //assume data pass
            data={eventSectionList}
            totalData={totalCount}
            eventId={eventId}
          />
        </div>
      </PageContainer>
    );
  }
}
