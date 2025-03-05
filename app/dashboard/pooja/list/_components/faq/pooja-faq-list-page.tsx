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
  addPoojaFAQList,
  addEditPoojaList,
  fetchPoojaFAQList,
  fetchPoojaList,
  fetchSinglePoojaList,
  IPoojaFAQList,
  IPoojaList,
  setPoojaFAQListData,
  setPoojaListData,
  updatePoojaFAQListData,
  updatePoojaListData,
  editPoojaFAQList
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { Switch } from '@/components/ui/switch';

export default function PoojaFAQListPage() {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const keyword = searchParams.get('q') || '';
  const active = searchParams.get('active') || '';
  const field = searchParams.get('field') || '';
  const entityId = searchParams.get('id') || '';
  const [open, setOpen] = useState(false);
  const [alertOpen, setAlertOpen] = useState(false);
  const [isUpdated, setIsUpdated] = useState(false);

  const handleEdit = (data: IPoojaFAQList) => {
    setOpen(true);
    setIsUpdated(true);
    if (data) {
      dispatch(setPoojaFAQListData(data));
    }
  };

  // Component For Cell Action
  interface CellActionProps {
    data: IPoojaList;
  }

  const CellAction: React.FC<CellActionProps> = ({ data }) => {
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
            <DropdownMenuItem onClick={() => handleEdit(data)}>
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

  const {
    poojaFAQList: {
      loading: poojaFAQListLoading,
      data: poojaFAQListData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaList);

  const {
    singlePoojaFAQListState: { data: faqData = [] }
  } = useAppSelector((state) => state.poojaList);

  console.log('The entityId value is:', entityId);

  // console.log("The isUpdate value is:", isUpdate)

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaList(entityId));
    }
  }, [entityId]);

  const page = parseInt(searchParams.get('page') ?? '1', 10);
  const pageSize = parseInt(searchParams.get('limit') ?? '5', 10);

  const form = useForm();

  useEffect(() => {
    dispatch(fetchPoojaFAQList({ page, pageSize, entityId }));
    dispatch(setPoojaFAQListData(null));
  }, [page, pageSize, entityId]);

  const poojaFAQList: IPoojaFAQList[] = poojaFAQListData;

  console.log('The faqData value is:', faqData);
  // const handleSave = () => {
  //   setOpen(false);
  // };

  const onSubmit = () => {
    console.log('The handleSubmit Button is Called');

    try {
      dispatch(addPoojaFAQList(entityId || null)).then((response: any) => {
        console.log('The response value is:', response);
        if (!response?.error) {
          setOpen(false);
          setIsUpdated(false);
          setPoojaFAQListData(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  const onUpdate = () => {
    console.log('The handleUpdate Button is Called');
    try {
      dispatch(editPoojaFAQList(entityId || null)).then((response: any) => {
        console.log('The response value is:', response);
        if (!response?.error) {
          setOpen(false);
          setIsUpdated(false);
          setPoojaFAQListData(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  const handleInputChange = (e: any) => {
    console.log('The handle Input Change is Called');
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaFAQListData({
        [name]:
          type === 'file'
            ? files[0]
            : type === 'checkbox'
            ? checked
            : type === 'number'
            ? Number(value)
            : value
      })
    );
  };

  const columns: ColumnDef<IPoojaFAQList>[] = [
    {
      accessorKey: 'regards',
      header: 'REGARDING',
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
            dispatch(updatePoojaFAQListData(updatedData));
            const result = await dispatch(
              editPoojaFAQList(row.original.pooja || null)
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
                  <DialogTitle>
                    {isUpdated ? 'UPDATE FAQ FORM' : 'ADD FAQ-FORM'}
                  </DialogTitle>
                </DialogHeader>
                <>
                  <Form {...form}>
                    <form className="space-y-8">
                      <div className="grid gap-2 py-4">
                        <div className="grid grid-cols-12 gap-2">
                          <div className="col-span-8">
                            <CustomTextField
                              name="regards"
                              label="Regarding"
                              value={(faqData as IPoojaFAQList)?.regards || ''}
                              onChange={handleInputChange}
                              placeholder="Enter this FAQ is Regarding"
                            />
                          </div>
                          <div className="col-span-4">
                            <CustomTextField
                              name="sequence"
                              label="Sequence"
                              type="number"
                              value={(faqData as IPoojaFAQList)?.sequence || ''}
                              onChange={handleInputChange}
                              placeholder="Enter FAQ Sequence"
                            />
                          </div>
                        </div>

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
                                  name="faq.question.en"
                                  multiple
                                  placeholder="Enter Your Question"
                                  value={
                                    (faqData as IPoojaFAQList)?.faq?.question
                                      ?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                {/* <Label htmlFor="name">Answer</Label> */}
                                <CustomTextField
                                  label="Answer"
                                  multiple
                                  name="faq.answer.en"
                                  placeholder="Enter Your Answer"
                                  value={
                                    (faqData as IPoojaFAQList)?.faq?.answer?.en
                                  }
                                  onChange={handleInputChange}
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
                                  name="faq.question.hi"
                                  placeholder="Enter Your Question"
                                  value={
                                    (faqData as IPoojaFAQList)?.faq?.question
                                      ?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-2">
                                {/* <Label htmlFor="name">Answer</Label> */}
                                <CustomTextField
                                  multiple
                                  label="Answer"
                                  name="faq.answer.hi"
                                  placeholder="Enter Your Answer"
                                  value={
                                    (faqData as IPoojaFAQList)?.faq?.answer?.hi
                                  }
                                  onChange={handleInputChange}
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
                  <Button
                    type="button"
                    onClick={isUpdated ? onUpdate : onSubmit}
                  >
                    {isUpdated ? 'Update FAQ' : 'Add FAQ'}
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
              data={poojaFAQList}
              totalItems={totalCount}
            />
          </div>
        </div>
      </div>
    </PageContainer>
  );
}
