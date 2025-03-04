'use client';
import { useEffect, useState } from 'react';
import PageContainer from '@/components/layout/page-container';
import { Button, buttonVariants } from '@/components/ui/button';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import { Edit, MoreHorizontal, Plus } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '@/redux/hooks';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import {
  addEditPoojaList,
  fetchPoojaList,
  fetchSinglePoojaList,
  IPoojaList,
  setPoojaListData,
  updatePoojaListData
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CardContent } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { Form } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { ColumnDef } from '@tanstack/react-table';
import { DataTable } from '@/components/ui/table/data-table';
import { AlertModal } from '@/components/modal/alert-modal';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { QuestionMarkCircledIcon } from '@radix-ui/react-icons';
import { Switch } from '@/components/ui/switch';

export default function PoojaFAQListPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';
  const entityId = searchParams.get('id') || '';
  const [open, setOpen] = useState(false);
  const [faqTitle, setFaqTitle] = useState('');
  const [alertOpen, setAlertOpen] = useState(false);

  // Component For Cell Action
  interface CellActionProps {
    data: IPoojaList;
  }

  const CellAction: React.FC<CellActionProps> = ({ data }) => {
    console.log('The selected Data value is:', data);
    const onConfirm = async () => {};

    return (
      <>
        <AlertModal
          isOpen={alertOpen}
          onClose={() => setAlertOpen(false)}
          onConfirm={onConfirm}
        />
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => setOpen(true)}>
              <Edit className="mr-2 h-4 w-4" /> Update
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </>
    );
  };

  const {
    singlePoojaListState: { data: cData = [] }
  } = useAppSelector((state) => state.poojaList);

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

  const form = useForm();
  useEffect(() => {
    dispatch(fetchPoojaList({ page, pageSize }));
    dispatch(setPoojaListData(null));
  }, [page, pageSize]);

  const poojaList: IPoojaList[] = poojaListData;

  const handleSearch = () => {
    if (!keyword || !field) {
      toast.warning(
        'Both Keyword and Field is required to Search with Keyword'
      );
    }
    dispatch(fetchPoojaList({ page, pageSize, keyword, field, active }));
  };

  const handleSave = () => {
    console.log('Saving FAQ:', faqTitle);
    setOpen(false);
  };

  const onSubmit = () => {
    console.log('Handle Submit is Called');
  };

  const columns: ColumnDef<IPoojaList>[] = [
    {
      accessorKey: 'title',
      header: 'Title',
      size: 500,
      maxSize: 700
    },
    {
      accessorKey: 'active',
      header: 'ACTIVE',
      cell: ({ row }) => {
        const handleToggle = async (checked: boolean) => {
          const updatedData = { ...row.original, active: checked };
          try {
            dispatch(updatePoojaListData(updatedData));
            const result = await dispatch(
              addEditPoojaList(row.original._id || null)
            ).unwrap();
            toast.success('Status Updated Successfully!');
          } catch (error: any) {
            console.error('Error updating active status:', error);
            toast.error('Failed to Update Status');
          }
        };

        return (
          <Switch
            checked={row.original.active}
            onCheckedChange={handleToggle}
            aria-label="Toggle Active Status"
          />
        );
      }
    },
    {
      header: 'ACTIONS',
      id: 'actions',
      cell: ({ row }) => <CellAction data={row.original} />
    }
  ];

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
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button variant="default">
                  <Plus className="mr-2 h-4 w-4" /> Add New
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[700px]">
                <DialogHeader>
                  <DialogTitle>Add FAQ</DialogTitle>
                </DialogHeader>
                <>
                  <Form {...form}>
                    <form
                      onSubmit={form.handleSubmit(onSubmit)}
                      className="space-y-8"
                    >
                      <div className="grid gap-4 py-4">
                        <CustomTextField
                          name="regarding"
                          label="Regarding"
                          value="Regarding Text"
                          placeholder="Enter this FAQ is Regarding"
                        />
                        <Tabs defaultValue="English" className="mt-4 w-full">
                          <TabsList className="flex w-full space-x-2 p-0">
                            <TabsTrigger
                              value="English"
                              className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                            >
                              English
                            </TabsTrigger>
                            <TabsTrigger
                              value="Hindi"
                              className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                            >
                              Hindi
                            </TabsTrigger>
                          </TabsList>

                          <TabsContent value="English">
                            <>
                              <div className="space-y-1">
                                {/* <Label htmlFor="name">Question</Label> */}
                                <CustomTextField
                                  label="Question"
                                  name="web.question.en"
                                  multiple
                                  placeholder="Enter Your Question"
                                  // value={(bData as IFaq)?.web?.question?.en || ''}
                                  // onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                {/* <Label htmlFor="name">Answer</Label> */}
                                <CustomTextField
                                  label="Answer"
                                  multiple
                                  name="web.answer.en"
                                  placeholder="Enter Your Answer"
                                  // value={(bData as IFaq)?.web?.answer?.en}
                                  // onChange={handleInputChange}
                                />
                              </div>
                            </>
                          </TabsContent>

                          <TabsContent value="Hindi">
                            <>
                              <div className="space-y-2">
                                {/* <Label htmlFor="name">Question</Label> */}
                                <CustomTextField
                                  multiple
                                  label="Question"
                                  name="web.question.hi"
                                  placeholder="Enter Your Question"
                                  // value={(bData as IFaq)?.web?.question?.hi || ''}
                                  // onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-2">
                                {/* <Label htmlFor="name">Answer</Label> */}
                                <CustomTextField
                                  multiple
                                  label="Answer"
                                  name="web.answer.hi"
                                  placeholder="Enter Your Answer"
                                  // aria-controls={form.control}
                                  // value={(bData as IFaq)?.web?.answer?.hi}
                                  // onChange={handleInputChange}
                                />
                              </div>
                            </>
                          </TabsContent>
                        </Tabs>
                      </div>
                    </form>
                  </Form>
                </>
                <DialogFooter>
                  <Button type="button" onClick={handleSave}>
                    Save changes
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          <div className="w-full">
            <DataTable
              columns={columns}
              data={poojaList}
              totalItems={totalCount}
            />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
