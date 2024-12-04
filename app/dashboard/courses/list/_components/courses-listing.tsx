'use client';

import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import {
  DropdownMenu,
  DropdownMenuItem,
  DropdownMenuContent,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import CourseTables from './course-table/course-table-index';

export default function CourseListingPage() {
  const dData = {
    name: 'Vikash',
    active: true,
    createdBy: 'SuperAdmin'
  };
  const tottalCount = 5;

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
        <CourseTables />
      </div>
    </PageContainer>
  );
}
