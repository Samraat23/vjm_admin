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
  addEditEventCulturalList,
  fetchSingleCulturalEventList,
  IMeditationCultural,
  updateCulturalEventListData
} from '@/redux/slices/events/meditation/utils/eventCulturalSlice';
import CustomDropdown from '@/utils/CustomDropdown';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleCulturalEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.meditationCultural);

  console.log('The wData value is:', wData);

  const [iconImage, setIconImage] = React.useState<File | null>(null);
  const [culturalImage, setCulturalImage] = React.useState<File | null>(null);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleCulturalEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateCulturalEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('name vlaye', name, value);
    dispatch(
      updateCulturalEventListData({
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
    const requiredFields: (keyof IMeditationCultural)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IMeditationCultural)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IMeditationCultural]?: string } = {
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
      dispatch(addEditEventCulturalList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/meditation/cultural?eventId=${eventId}`
            );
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

  const handleDropdownChange = (e: { name: string; value: string }) => {
    const { name, value } = e;

    dispatch(updateCulturalEventListData({ [name]: value }));
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Meditation Event Cultural List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <div className="flex items-center space-x-2">
              <div className="mx-auto mb-16 w-full">
                {/* <CardContent> */}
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
                      placeholder="Enter the Meditation Event Cultural Name"
                      value={(wData as IMeditationCultural)?.name || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="sequence"
                      label="Sequence"
                      placeholder="Enter your Sequence"
                      type="number"
                      value={(wData as IMeditationCultural)?.sequence || ''}
                      onChange={handleInputChange}
                    />
                    <FormItem className="space-y-3">
                      <FormLabel>Cultural Image</FormLabel>
                      <FileUploader
                        value={culturalImage ? [culturalImage] : []}
                        onValueChange={(newFiles: any) => {
                          setCulturalImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'culturalImage',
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
                        {typeof (wData as IMeditationCultural)
                          ?.culturalImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (wData as IMeditationCultural)?.culturalImage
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
                            name="content.title.en"
                            // control={form.control}
                            label="Title"
                            value={
                              (wData as IMeditationCultural)?.content?.title
                                ?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.title.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.shortDescription.en"
                            // control={form.control}
                            label="Short Description"
                            value={
                              (wData as IMeditationCultural)?.content
                                ?.shortDescription?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.shortDescription.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.fullDescription.en"
                            // control={form.control}
                            label="Full Description"
                            value={
                              (wData as IMeditationCultural)?.content
                                ?.fullDescription?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.fullDescription.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <div className="my-4">
                          <CustomTextEditor
                            name="content.title.hi"
                            // control={form.control}
                            label="Title"
                            value={
                              (wData as IMeditationCultural)?.content?.title
                                ?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.title.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="my-4">
                          <CustomTextEditor
                            name="content.shortDescription.hi"
                            // control={form.control}
                            label="Short Description"
                            value={
                              (wData as IMeditationCultural)?.content
                                ?.shortDescription?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.shortDescription.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.fullDescription.hi"
                            // control={form.control}
                            label="Full Description"
                            value={
                              (wData as IMeditationCultural)?.content
                                ?.fullDescription?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.fullDescription.hi',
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
                {/* </CardContent> */}
              </div>
            </div>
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
