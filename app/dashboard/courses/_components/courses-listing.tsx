'use clent';

import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { useAppSelector } from '@/redux/hooks';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function courseListingPage() {
  // } = useAppSelector((state) => state.courses)
  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex-items-start justify-between">
          <Heading title={'Courses (0)'} description="" />
          <Link
            href={'/deshboard/department/add'}
            className={buttonVariants({ variant: 'default' })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
          <Separator />
          {/* <CoursesTable data={dData} totalData={totalCount} /> */}
        </div>
      </div>
    </PageContainer>
  );
}
