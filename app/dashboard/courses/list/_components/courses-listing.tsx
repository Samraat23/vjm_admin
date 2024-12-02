'use clent';

import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { useAppSelector } from '@/redux/hooks';
import { Plus } from 'lucide-react';
import Link from 'next/link';

export default function courseListingPage() {
  // } = useAppSelector((state) => state.courses)
  return (
    <PageContainer>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading title={'Course-List'} description="Life learning courses" />
          <Link
            href={'/dashboard/courses/list/add'}
            className={cn(buttonVariants(), 'text-xs md:text-sm')}
          >
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </div>
        <Separator />
      </div>
    </PageContainer>
  );
}
