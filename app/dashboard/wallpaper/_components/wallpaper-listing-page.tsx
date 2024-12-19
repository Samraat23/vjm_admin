'use client';

import PageContainer from '@/components/layout/page-container';
import { buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  fetchWallpaperList,
  setWallpaperData
} from '@/redux/slices/wallpaperSlice';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import WallpaperTable from './wallpaper-tables';

export default function WallpaperListingPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    wallpaperListState: {
      loading,
      data: dData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.wallpaper);

  useEffect(() => {
    dispatch(fetchWallpaperList({ page, pageSize }));
    dispatch(setWallpaperData(null));
  }, [page, pageSize]);

  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading
            title={`Wallpaper (${totalCount})`}
            description="Life Imagination"
          />
          <Link
            href={'/deshboard/wallpaper/add'}
            className={buttonVariants({ variant: 'default' })}
          >
            <Plus className="mr-2 h-4 w-4" /> Add New
          </Link>
        </div>
        <Separator />
        <WallpaperTable data={dData} totalData={totalCount} />
      </div>
    </PageContainer>
  );
}
