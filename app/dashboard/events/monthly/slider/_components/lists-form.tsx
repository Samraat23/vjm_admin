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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Loader2 } from 'lucide-react';
import {
  addEditEventSliderList,
  fetchSingleSliderEventList,
  IEventSlider,
  updateSilderEventListData
} from '@/redux/slices/events/utils/eventSliderSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleSliderEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.sliderEvents);

  const [sliderImage, setSliderImage] = React.useState<File | null>(null);
  const [appImage, setAppImage] = React.useState<File | null>(null);
  const [webAppImage, setWebAppImage] = React.useState<File | null>(null);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleSliderEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateSilderEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSilderEventListData({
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
    const requiredFields: (keyof IEventSlider)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventSlider)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventSlider]?: string } = {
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
      dispatch(addEditEventSliderList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(`/dashboard/events/monthly/slider?eventId=${eventId}`);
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
            Monthly Event Slider List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Card className="mx-auto mb-16 w-full">
                  <CardContent>
                    <Form {...form}>
                      <form
                        onSubmit={form.handleSubmit(handleSubmit)}
                        className="space-y-8"
                      >
                        {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                        <CustomTextField
                          name="name"
                          // control={form.control}
                          label="Name"
                          required={true}
                          placeholder="Enter the Monthly Evnet Slider Name"
                          value={(wData as IEventSlider)?.name || ''}
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="sequence"
                          label="Sequence"
                          placeholder="Enter your Sequence"
                          type="number"
                          value={(wData as IEventSlider)?.sequence || ''}
                          onChange={handleInputChange}
                        />

                        <FormItem className="space-y-3">
                          <FormLabel>Web Desktop Image</FormLabel>
                          <FileUploader
                            value={sliderImage ? [sliderImage] : []}
                            onValueChange={(newFiles: any) => {
                              setSliderImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'sliderImage',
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
                            {typeof (wData as IEventSlider)?.sliderImage ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (wData as IEventSlider)?.sliderImage
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        <FormItem className="space-y-3">
                          <FormLabel>Web Mobile Image</FormLabel>
                          <FileUploader
                            value={webAppImage ? [webAppImage] : []}
                            onValueChange={(newFiles: any) => {
                              setWebAppImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'webAppImage',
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
                            {typeof (wData as IEventSlider)?.webAppImage ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (wData as IEventSlider)?.webAppImage
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        <FormItem className="space-y-3">
                          <FormLabel>App Image</FormLabel>
                          <FileUploader
                            value={appImage ? [appImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAppImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'appImage',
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
                            {typeof (wData as IEventSlider)?.appImage ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (wData as IEventSlider)?.appImage
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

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
                              <CustomTextEditor
                                name="title.en"
                                // control={form.control}
                                label="Slider Title English"
                                value={(wData as IEventSlider)?.title?.en || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'title.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </>
                          </TabsContent>

                          <TabsContent value="Hindi">
                            <>
                              <CustomTextEditor
                                name="title.hi"
                                // control={form.control}
                                label="Slider Title Hindi"
                                value={(wData as IEventSlider)?.title?.hi || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'title.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </>
                          </TabsContent>
                        </Tabs>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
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
          <Button
            type="submit"
            onClick={() => handleSubmit()}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submit...
              </>
            ) : (
              'Submit'
            )}
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
