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
import slugify from 'slugify';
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
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditPoojaSubItems,
  fetchPoojaMainItemList,
  fetchSinglePoojaSubItem,
  IPoojaSubItem,
  updatePoojaSubItemData
} from '@/redux/slices/yugrishi_pooja_center/itemSlice';

export default function SubItemsForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singlePoojaSubItemState: { loading, data: cData = [] },
    poojaMainItemsList: { loading: mainItemLoading, data: mainItemsList = [] }
  } = useAppSelector((state) => state.poojaItem);

  // Code for the Multiple Selection on Search For Category DropDown
  const [mainItemQuery, setMainItemQuery] = React.useState<string>('');

  // Debounced function for searching categories
  const debouncedSearchMainItem = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(
          fetchPoojaMainItemList({
            field: 'name',
            keyword: query,
            subType: 'yes'
          })
        );
      }
    }, 800),
    [dispatch]
  );

  // Handle search input change
  const handleSearchMainItem = (inputValue: string) => {
    setMainItemQuery(inputValue);
    debouncedSearchMainItem(inputValue);
  };

  console.log('The main items List value is:', mainItemsList);
  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaSubItem(entityId));
    }
  }, [entityId]);

  console.log('The cData value is:', cData);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaSubItemData({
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
    const requiredFields: (keyof IPoojaSubItem)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaSubItem)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaSubItem]?: string } = {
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
      dispatch(addEditPoojaSubItems(entityId || null)).then((response: any) => {
        console.log('The response value is:', response);
        if (!response?.error) {
          router.push('/dashboard/pooja/items/sub');
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Yugrishi Pooja Sub Items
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
                      placeholder="Enter Your Yugrishi Pooja Sub Item Name "
                      value={(cData as IPoojaSubItem)?.name || ''}
                      onChange={handleInputChange}
                    />
                    <CustomReactSelect
                      options={mainItemQuery ? mainItemsList : []}
                      isMulti
                      label="Select Main Items"
                      getOptionLabel={(option) => option.name}
                      getOptionValue={(option) => option._id}
                      placeholder="Select Main Item For Yugrishi Pooja Sub Type"
                      onInputChange={handleSearchMainItem}
                      onChange={(e: any) =>
                        handleInputChange({
                          target: { name: 'mainItems', value: e }
                        })
                      }
                      value={(cData as IPoojaSubItem)?.mainItems || []}
                    />
                    <CustomTextField
                      name="price"
                      // control={form.control}
                      label="Price"
                      type="number"
                      required={true}
                      placeholder="Enter the Price Value of Sub Items "
                      value={(cData as IPoojaSubItem)?.price}
                      onChange={handleInputChange}
                    />
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>YUGRISHI POOJA MAIN ITEMS DETAILS</CardTitle>
                      </CardHeader>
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
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>ENGLISH CONTENT</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="content.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPoojaSubItem)?.content?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="shortDescription">
                                Short Description
                              </Label>
                              <Input
                                name="content.shortDescription.en"
                                placeholder="Enter Yugrishi Pooja Main Items Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaSubItem)?.content
                                    ?.shortDescription?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.description.en"
                                label="Description"
                                placeholder="Write Something Here..."
                                value={
                                  (cData as IPoojaSubItem)?.content?.description
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>HINDI CONTENT</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="content.title.hi"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPoojaSubItem)?.content?.title
                                    ?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="shortDescription">
                                Short Description
                              </Label>
                              <Input
                                name="content.shortDescription.hi"
                                placeholder="Enter Yugrishi Pooja Sub Items Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaSubItem)?.content
                                    ?.shortDescription?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.description.hi"
                                label="Description"
                                placeholder="Write Something Here..."
                                value={
                                  (cData as IPoojaSubItem)?.content?.description
                                    ?.hi || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>
                      </Tabs>
                    </Card>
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
