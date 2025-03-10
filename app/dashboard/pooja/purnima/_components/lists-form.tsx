'use client';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import { fetchPoojaList } from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import {
  addEditPoojaPurnimaList,
  fetchSinglePoojaPurnimaList,
  IPoojaPurnima,
  updatePoojaPurnimaListData
} from '@/redux/slices/yugrishi_pooja_center/purnimaSlice';
import moment from 'moment';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    poojaList: {
      loading: poojaListLoading,
      data: poojaList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaList);

  const {
    singlePoojaPurnimaListState: {
      loading: poojaPurnimaLoading,
      data: cData = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaPurnima);

  // Code for the Single Selection on Search For Pooja DropDown
  const [poojaQuery, setPoojaQuery] = React.useState<string>('');
  // Debounced function for searching Pooja List
  const debouncedSearchPoojaList = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchPoojaList({ field: 'title', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchPoojaList = (inputValue: string) => {
    setPoojaQuery(inputValue);
    debouncedSearchPoojaList(inputValue);
  };

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaPurnimaList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaPurnimaListData({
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

  const handleSubmit = () => {
    const requiredFields: (keyof IPoojaPurnima)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaPurnima)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaPurnima]?: string } = {
        name: 'Name'
      };

      const missingFieldLabels = missingFields.map(
        (field) => fieldLabels[field] || field
      );
      toast.error(
        `Please fill the required fields: ${missingFieldLabels.join(', ')}`
      );
      return;
    }

    try {
      dispatch(addEditPoojaPurnimaList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/pooja/purnima');
            toast.success(response?.payload?.message);
          } else {
            toast.error(response.payload);
          }
        }
      );
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };
  console.log('The Purnima Data value is:', cData as IPoojaPurnima);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Yugrishi Pooja Purnima List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(handleSubmit)}
                    className="w-full space-y-8"
                  >
                    {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                    <CustomTextField
                      name="name"
                      // control={form.control}
                      label="Name"
                      required={true}
                      placeholder="Enter your Yugrishi Pooja Purnima Name"
                      value={(cData as IPoojaPurnima)?.name}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="sequence"
                      // control={form.control}
                      label="Sequence"
                      placeholder="Enter your Sequence"
                      type="number"
                      value={(cData as IPoojaPurnima)?.sequence || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="date"
                      // control={form.control}
                      label="Purnima Date"
                      placeholder="Enter your Sequence"
                      type="date"
                      value={
                        (cData as IPoojaPurnima)?.date
                          ? moment((cData as IPoojaPurnima)?.date).format(
                              'YYYY-MM-DD'
                            )
                          : ''
                      }
                      onChange={handleInputChange}
                    />
                    <CustomReactSelect
                      options={poojaQuery ? poojaList : []}
                      label="Select Yugrishi Pooja "
                      getOptionLabel={(option) => option.title}
                      getOptionValue={(option) => option._id}
                      placeholder="Select Yugrishi Pooja List"
                      onInputChange={handleSearchPoojaList}
                      onChange={(e: any) =>
                        handleInputChange({
                          target: { name: 'pooja', value: e }
                        })
                      }
                      value={(cData as IPoojaPurnima)?.pooja || []}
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
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>ENGLISH CONTENT</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Purnima Tithi Title</Label>
                              <Input
                                name="content.title.en"
                                placeholder="Enter your Purnima Tithi Title"
                                value={
                                  (cData as IPoojaPurnima)?.content?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Date</Label>
                              <Input
                                name="content.date.en"
                                placeholder="Enter Purnima Tithi Date"
                                value={
                                  (cData as IPoojaPurnima)?.content?.date?.en ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Tithi Time</Label>
                              <Input
                                name="content.time.en"
                                placeholder="Enter Purnima Tithi Time"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaPurnima)?.content?.time?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Vrat Name</Label>
                              <Input
                                name="content.vrat.en"
                                placeholder="Enter Purnima Vrat Name List"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaPurnima)?.content?.vrat?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>HINDI CONTENT</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Purnima Tithi Title</Label>
                              <Input
                                name="content.title.hi"
                                placeholder="Enter your Purnima Tithi Title"
                                value={
                                  (cData as IPoojaPurnima)?.content?.title
                                    ?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Date</Label>
                              <Input
                                name="content.date.hi"
                                placeholder="Enter Purnima Tithi Date"
                                value={
                                  (cData as IPoojaPurnima)?.content?.date?.hi ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Tithi Time</Label>
                              <Input
                                name="content.time.hi"
                                placeholder="Enter Purnima Tithi Time"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaPurnima)?.content?.time?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Vrat Name</Label>
                              <Input
                                name="content.vrat.hi"
                                placeholder="Enter Purnima Vrat Name List"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaPurnima)?.content?.vrat?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </form>
                </Form>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
