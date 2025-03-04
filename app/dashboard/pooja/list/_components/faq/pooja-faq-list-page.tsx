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
import { toast } from 'sonner';
import {
  fetchPoojaList,
  fetchSinglePoojaList,
  IPoojaList,
  setPoojaListData
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import PoojaListFAQ from './list-tables';

export default function PoojaFAQListPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';
  const entityId = searchParams.get('id') || '';

  const {
    singlePoojaListState: { data: cData = [] }
  } = useAppSelector((state) => state.poojaList);

  console.log('The cData value is in FAQ:', cData);
  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaList(entityId));
    }
  }, [entityId]);

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    poojaList: {
      loading: poojaListLoading,
      data: poojaListData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaList);

  useEffect(() => {
    dispatch(fetchPoojaList({ page, pageSize }));
    dispatch(setPoojaListData(null));
  }, [page, pageSize]);

  // You can safely assume `eData` is populated now
  const poojaList: IPoojaList[] = poojaListData;

  const handleSearch = () => {
    if (!keyword || !field) {
      toast.warning(
        'Both Keyword and Field is required to Search with Keyword'
      );
    }
    dispatch(fetchPoojaList({ page, pageSize, keyword, field, active }));
  };

  return (
    <PageContainer scrollable>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <Heading
            title={`Yugrishi (${
              (cData as IPoojaList)?.title || ''
            }) FAQ List (${totalCount})`}
            description=""
          />
          <div className="flex gap-5">
            <Link
              href={'/dashboard/pooja/list/faq/add'}
              className={buttonVariants({ variant: 'default' })}
            >
              <Plus className="mr-2 h-4 w-4" /> Add New
            </Link>
          </div>
        </div>
        <Separator />
        <PoojaListFAQ
          data={poojaList}
          totalData={totalCount}
          handleSearch={handleSearch}
        />
      </div>
    </PageContainer>
  );
}
