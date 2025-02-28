'use client';
import {
  FileCard,
  FileUploader,
  FileViewCard
} from '@/components/file-uploader';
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
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomDropdown from '@/utils/CustomDropdown';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  addEditPoojaMainItems,
  fetchSinglePoojaMainItem,
  IPoojaMainItem,
  updatePoojaMainItemData
} from '@/redux/slices/yugrishi_pooja_center/itemSlice';

export default function MainItemsForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singlePoojaMainItemState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.poojaItem);

  const form = useForm();
  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaMainItem(entityId));
    }
  }, [entityId]);

  console.log('The cData value is:', cData);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaMainItemData({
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
    const requiredFields: (keyof IPoojaMainItem)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaMainItem)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaMainItem]?: string } = {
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
      dispatch(addEditPoojaMainItems(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/pooja/items/main');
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

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Yugrishi Pooja Main Items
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
                      placeholder="Enter Your Yugrishi Pooja Main Item Name "
                      value={(cData as IPoojaMainItem)?.name || ''}
                      onChange={handleInputChange}
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">
                        Sub Items :
                      </label>
                      <RadioGroup
                        className="flex space-x-4"
                        value={(cData as IPoojaMainItem)?.subType || ''}
                        onValueChange={(value: 'yes' | 'no') =>
                          handleInputChange({
                            target: {
                              name: 'subType',
                              value: value
                            }
                          })
                        }
                      >
                        <label className="flex cursor-pointer items-center space-x-2">
                          <RadioGroupItem value="yes" />
                          <span>Yes</span>
                        </label>
                        <label className="flex cursor-pointer items-center space-x-2">
                          <RadioGroupItem value="no" />
                          <span>No</span>
                        </label>
                      </RadioGroup>
                    </div>
                    {(cData as IPoojaMainItem)?.subType === 'no' && (
                      <CustomTextField
                        name="price"
                        label="Price"
                        type="number"
                        required={true}
                        placeholder="Enter the Price Value of Main Items "
                        value={(cData as IPoojaMainItem)?.price}
                        onChange={handleInputChange}
                      />
                    )}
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
                                  (cData as IPoojaMainItem)?.content?.title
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
                                  (cData as IPoojaMainItem)?.content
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
                                  (cData as IPoojaMainItem)?.content
                                    ?.description?.en || ''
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
                                  (cData as IPoojaMainItem)?.content?.title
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
                                placeholder="Enter Yugrishi Pooja Main Items Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaMainItem)?.content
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
                                  (cData as IPoojaMainItem)?.content
                                    ?.description?.hi || ''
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
