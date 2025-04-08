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
} from '@/redux/slices/events/special/utils/eventSliderSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');

  console.log('The entity Id value is:', entityId, eventId);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleSliderEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.sliderEvents);

  console.log('The wData value is:', wData);

  const [sliderImage, setSliderImage] = React.useState<File | null>(null);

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
            router.push(`/dashboard/events/special/slider?eventId=${eventId}`);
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
            Special Event Slider List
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
                          placeholder="Enter the Special Event Slider Name"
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
                        <CustomTextField
                          name="time"
                          label="Time"
                          placeholder="Enter time"
                          type="number"
                          value={(wData as IEventSlider)?.time || ''}
                          onChange={handleInputChange}
                        />

                        <FormItem className="space-y-3">
                          <FormLabel>Slider Image</FormLabel>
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
                            <div className="mb-4">
                              <CustomTextEditor
                                name="title.en"
                                // control={form.control}
                                label="Title"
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
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="description.en"
                                // control={form.control}
                                label="Description"
                                value={
                                  (wData as IEventSlider)?.description?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="date.en"
                                // control={form.control}
                                label="Date"
                                value={(wData as IEventSlider)?.date?.en || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'date.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="location.Address.en"
                                // control={form.control}
                                label="Location Address"
                                value={
                                  (wData as IEventSlider)?.location?.Address
                                    ?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'location.Address.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="location.city.en"
                                // control={form.control}
                                label="Location City"
                                value={
                                  (wData as IEventSlider)?.location?.city?.en ||
                                  ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'location.city.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </TabsContent>

                          <TabsContent value="Hindi">
                            <div className="mb-4">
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
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="description.hi"
                                // control={form.control}
                                label="Description"
                                value={
                                  (wData as IEventSlider)?.description?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="date.hi"
                                // control={form.control}
                                label="Date"
                                value={(wData as IEventSlider)?.date?.hi || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'date.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="location.Address.hi"
                                // control={form.control}
                                label="Location Address"
                                value={
                                  (wData as IEventSlider)?.location?.Address
                                    ?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'location.Address.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="location.city.hi"
                                // control={form.control}
                                label="Location City"
                                value={
                                  (wData as IEventSlider)?.location?.city?.hi ||
                                  ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'location.city.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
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
