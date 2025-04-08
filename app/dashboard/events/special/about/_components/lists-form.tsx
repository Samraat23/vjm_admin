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
  addEditEventAboutList,
  fetchSingleAboutEventList,
  IEventAbout,
  updateAboutEventListData
} from '@/redux/slices/events/special/utils/eventAboutSlice';
import CustomDropdown from '@/utils/CustomDropdown';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');

  console.log('The entity Id value is:', entityId, eventId);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleAboutEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.specialAboutEvents);

  console.log('The wData value is:', wData);

  const [sideImage, setSideImage] = React.useState<File | null>(null);
  const [isCentered, setisCentered] = React.useState<boolean>(false);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleAboutEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateAboutEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateAboutEventListData({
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
    const requiredFields: (keyof IEventAbout)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventAbout)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventAbout]?: string } = {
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
      dispatch(addEditEventAboutList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(`/dashboard/events/special/about?eventId=${eventId}`);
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

    if (name === 'imageAlignment') {
      setisCentered(value === 'center');
    }

    dispatch(updateAboutEventListData({ [name]: value }));
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Special Event About List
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
                          placeholder="Enter the Special Event About Name"
                          value={(wData as IEventAbout)?.name || ''}
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="sequence"
                          label="Sequence"
                          placeholder="Enter your Sequence"
                          type="number"
                          value={(wData as IEventAbout)?.sequence || ''}
                          onChange={handleInputChange}
                        />

                        <FormItem className="space-y-3">
                          <FormLabel>Side Image</FormLabel>
                          <FileUploader
                            value={sideImage ? [sideImage] : []}
                            onValueChange={(newFiles: any) => {
                              setSideImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'sideImage',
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
                            {typeof (wData as IEventAbout)?.sideImage ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (wData as IEventAbout)?.sideImage
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <CustomDropdown
                          label="Image Alignment"
                          name="imageAlignment"
                          defaultValue="right"
                          data={[
                            { name: 'Left', _id: 'left' },
                            { name: 'Center', _id: 'center' },
                            { name: 'Right', _id: 'right' }
                          ]}
                          value={(wData as IEventAbout)?.imageAlignment || ''}
                          onChange={handleDropdownChange}
                        />

                        {isCentered && (
                          <CustomDropdown
                            label="Image Position"
                            name="position"
                            defaultValue="top"
                            data={[
                              { name: 'Top', _id: 'top' },
                              { name: 'Bottom', _id: 'bottom' }
                            ]}
                            value={(wData as IEventAbout)?.position || ''}
                            onChange={handleDropdownChange}
                          />
                        )}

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
                                value={(wData as IEventAbout)?.title?.en || ''}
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
                                  (wData as IEventAbout)?.description?.en || ''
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
                                name="quotes.en"
                                // control={form.control}
                                label="Quote"
                                value={(wData as IEventAbout)?.quotes?.en || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'quotes.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="subTitle.en"
                                // control={form.control}
                                label="SubTitle"
                                value={
                                  (wData as IEventAbout)?.subTitle?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'subTitle.en',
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
                                label="About Title Hindi"
                                value={(wData as IEventAbout)?.title?.hi || ''}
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
                                  (wData as IEventAbout)?.description?.hi || ''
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
                                name="quotes.hi"
                                // control={form.control}
                                label="Quote"
                                value={(wData as IEventAbout)?.quotes?.hi || ''}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'quotes.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="mb-4">
                              <CustomTextEditor
                                name="subTitle.hi"
                                // control={form.control}
                                label="SubTitle"
                                value={
                                  (wData as IEventAbout)?.subTitle?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'subTitle.hi',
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
