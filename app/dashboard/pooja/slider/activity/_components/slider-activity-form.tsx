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
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditActivitySlidersList,
  fetchSingleActivitySlidersList,
  IActivitySliders,
  updateActivitySlidersListData
} from '@/redux/slices/yugrishi_pooja_center/sliderSlice';
import { Checkbox } from '@/components/ui/checkbox';
import slugify from 'slugify';

export default function ActivityListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleActivitySlidersState: { data: jData }
  } = useAppSelector((state) => state.sliders);
  const [ActivityImg, setActivityImg] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleActivitySlidersList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    console.log('The handleInput change is called');
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateActivitySlidersListData({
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
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const requiredFields: (keyof IActivitySliders)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(jData as IActivitySliders)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IActivitySliders]?: string } = {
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
      dispatch(addEditActivitySlidersList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/pooja/slider/activity');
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

  console.log('The jData value is:', jData);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Activity Slider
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
                      placeholder="Enter Activity Name "
                      value={(jData as IActivitySliders)?.name}
                      onChange={handleInputChange}
                    />

                    <CustomTextField
                      name="sequence"
                      // control={form.control}
                      label="Sequence"
                      type="number"
                      // required={true}
                      placeholder="Enter the Sequence Number "
                      value={(jData as IActivitySliders)?.sequence}
                      onChange={handleInputChange}
                    />

                    <FormItem className="space-y-3">
                      <FormLabel>Activity Image</FormLabel>
                      <FileUploader
                        value={ActivityImg ? [ActivityImg] : []}
                        onValueChange={(newFiles: any) => {
                          setActivityImg(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'activity_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        // onUpload={handleInputChange}
                        accept={{ 'image/*': [] }}
                        // maxFiles={2}
                        maxSize={1024 * 1024 * 2}
                        // multiple
                      />
                      <>
                        {typeof (jData as IActivitySliders)?.activity_image ===
                          'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (jData as IActivitySliders)?.activity_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>Activity Slider</CardTitle>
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
                                name="title.en"
                                placeholder="Enter your Title"
                                value={
                                  (jData as IActivitySliders)?.title?.en || ''
                                }
                                onChange={handleInputChange}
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
                                name="title.hi"
                                placeholder="Enter your Title"
                                value={
                                  (jData as IActivitySliders)?.title?.hi || ''
                                }
                                onChange={handleInputChange}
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
          <Button type="submit" onClick={(e: any) => handleSubmit(e)}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
