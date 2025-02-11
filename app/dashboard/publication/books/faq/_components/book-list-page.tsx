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
  fetchWisdomList,
  IWisdom,
  setWisdomListData
} from '@/redux/slices/wisdomSlice';
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
import WisdomListTable from './list-tables';
import BookListFaqTable from './list-tables';
import {
  fetchBookListFaq,
  IBookFaq,
  setBookListFaqData
} from '@/redux/slices/publication/bookListFaqSlice';

type TEmployeeListingPage = {
  currentEmp: TCurrentEmployee;
  empPermissions: TCurrentEmployeePermission;
};

export default function BookListFaqPage({
  currentEmp,
  empPermissions
}: TEmployeeListingPage) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const {
    bookListFaq: {
      loading: bookListLoading,
      data: bookData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.bookListFaq);

  console.log('statebookFaq', totalCount);

  useEffect(() => {
    dispatch(fetchBookListFaq({ page, pageSize }));
    dispatch(setBookListFaqData(null));
  }, [page, pageSize]);

  const booklist: IBookFaq[] = bookData;

  const handleSearch = () => {
    if (!field || !keyword) {
      toast.warning(
        'Both Keyword and Field is required to Search with Keyword'
      );
    }
    dispatch(fetchBookListFaq({ page, pageSize, keyword, field, active }));
  };

  console.log('The book data value is:', bookData, totalCount);

  const handleExport = async () => {
    // dispatch(
    //   fetchBookListFaq({
    //     page,
    //     pageSize,
    //     keyword,
    //     field,
    //     active,
    //     exportData: true
    //   })
    // ).then((response: any) => {
    //   if (response?.error) {
    //     toast.error("Can't Export The Data Something Went Wrong");
    //   }
    //   const allWisodmList = response.payload?.publicationBookListFaq;
    //   const fileType =
    //     'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    //   const fileExtension = '.xlsx';
    //   const fileName = 'wisdom_list';
    //   const ws = XLSX.utils.json_to_sheet(
    //     allWisodmList?.map((row: any) => {
    //       const id = row?._id || 'N/A';
    //       const active = row?.active || 'false';
    //       const createdAt = row?.createdAt
    //         ? new Date(row.createdAt).toLocaleDateString('en-GB', {
    //             hour12: false
    //           })
    //         : 'N/A';
    //       const updatedAt = row?.updatedAt
    //         ? new Date(row.updatedAt).toLocaleDateString('en-GB', {
    //             hour12: false
    //           })
    //         : 'N/A';
    //       const wisdomListName = row?.title || 'N/A';
    //       const wisdomListSlug = row?.slug || 'N/A';
    //       const sequence = row?.sequence || `N/A`;
    //       return {
    //         ID: id,
    //         Title: wisdomListName,
    //         Slug: wisdomListSlug,
    //         Active: active,
    //         Sequence: sequence,
    //         MetaTitle: row?.metaTitle,
    //         MetaDescription: row?.metaDescription,
    //         MetaKeyword: row?.metaKeywords,
    //         Created_At: createdAt,
    //         Updated_At: updatedAt
    //       };
    //     })
    //   );
    //   const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
    //   const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
    //   const data = new Blob([excelBuffer], { type: fileType });
    //   const url = URL.createObjectURL(data);
    //   const a = document.createElement('a');
    //   a.href = url;
    //   a.download = fileName + fileExtension;
    //   a.click();
    // });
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
            <Heading title={`Book List Faq (${totalCount})`} description="" />
            <div className="flex gap-5">
              <Button variant="default" onClick={handleExport}>
                Export All
              </Button>
              {empPermissions.permission.add ? (
                <Link
                  href={'/dashboard/publication/books/faq/add'}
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
          <BookListFaqTable
            data={booklist}
            totalData={totalCount}
            handleSearch={handleSearch}
          />
        </div>
      </PageContainer>
    );
  }
}
