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
import { toast } from 'sonner';
import * as XLSX from 'xlsx';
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

  const handleExport = async () => {
    dispatch(
      fetchBookListFaq({
        page,
        pageSize,
        keyword,
        field,
        active,
        exportData: true
      })
    ).then((response: any) => {
      if (response?.error) {
        toast.error("Can't Export The Data Something Went Wrong");
      }
      const allWisodmPublicationFAQList =
        response.payload?.publicationBookListFaq;
      const fileType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
      const fileExtension = '.xlsx';
      const fileName = 'FAQ_List';
      const ws = XLSX.utils.json_to_sheet(
        allWisodmPublicationFAQList?.map((row: any) => {
          const id = row?._id || 'N/A';
          const active = row?.active || 'false';
          const wisdomListFaqName = row?.name || 'N/A';
          const sequence = row?.sequence || `N/A`;
          const publication_Type = row?.type;
          const web_Question_English = row?.web?.question?.en;
          const web_Answer_English = row?.web?.answer?.en;
          const web_Question_Hindi = row?.web?.question?.hi;
          const web_Answer_Hindi = row?.web?.answer?.hi;
          const web_Active = row?.web?.active;
          const app_Question_English = row?.app?.question?.en;
          const app_Answer_English = row?.app?.answer?.en;
          const app_Question_Hindi = row?.app?.question?.hi;
          const app_Answer_Hindi = row?.app?.answer?.hi;
          const app_Active = row?.app?.active;
          return {
            ID: id,
            Title: wisdomListFaqName,
            Sequence: sequence,
            Active: active,
            Publication_Type: publication_Type,
            Web_Active: web_Active,
            Web_Question_English: web_Question_English,
            Web_Answer_English: web_Answer_English,
            Web_Question_Hindi: web_Question_Hindi,
            Web_Answer_Hindi: web_Answer_Hindi,
            app_Active: app_Active,
            app_Question_English: app_Question_English,
            app_Answer_English: app_Answer_English,
            app_Question_Hindi: app_Question_Hindi,
            app_Answer_Hindi: app_Answer_Hindi
          };
        })
      );
      const wb = { Sheets: { data: ws }, SheetNames: ['data'] };
      const excelBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'array' });
      const data = new Blob([excelBuffer], { type: fileType });
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName + fileExtension;
      a.click();
    });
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
