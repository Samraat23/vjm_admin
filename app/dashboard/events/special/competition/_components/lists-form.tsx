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
  addEditEventCompetitionList,
  fetchSingleCompetitionEventList,
  ISpecialCompetition,
  updateCompetitionEventListData
} from '@/redux/slices/events/special/utils/eventCompetitonSlice';
import CustomDropdown from '@/utils/CustomDropdown';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleCompetitionEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.specialCompetitionEvent);

  console.log('The wData value is:', wData);

  const [iconImage, setIconImage] = React.useState<File | null>(null);
  const [competitionImage, setCompetitionImage] = React.useState<File | null>(
    null
  );

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleCompetitionEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateCompetitionEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('name vlaye', name, value);
    dispatch(
      updateCompetitionEventListData({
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
    const requiredFields: (keyof ISpecialCompetition)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ISpecialCompetition)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ISpecialCompetition]?: string } = {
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
      dispatch(addEditEventCompetitionList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/special/competition?eventId=${eventId}`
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

    dispatch(updateCompetitionEventListData({ [name]: value }));
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Special Event Competition List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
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
                        placeholder="Enter the Special Event Competition Name"
                        value={(wData as ISpecialCompetition)?.name || ''}
                        onChange={handleInputChange}
                      />
                      <CustomTextField
                        name="sequence"
                        label="Sequence"
                        placeholder="Enter your Sequence"
                        type="number"
                        value={(wData as ISpecialCompetition)?.sequence || ''}
                        onChange={handleInputChange}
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
                          <CustomTextField
                            name="title.en"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter the Title"
                            value={
                              (wData as ISpecialCompetition)?.title?.en || ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="description"
                            // control={form.control}
                            label="Description"
                            required={true}
                            placeholder="Enter the Description"
                            value={
                              (wData as ISpecialCompetition)?.desciption?.en ||
                              ''
                            }
                            onChange={handleInputChange}
                          />
                        </TabsContent>

                        <TabsContent value="Hindi">
                          <CustomTextField
                            name="title.hi"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter the Title"
                            value={
                              (wData as ISpecialCompetition)?.title?.hi || ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="description.hi"
                            // control={form.control}
                            label="Description"
                            required={true}
                            placeholder="Enter the Description"
                            value={
                              (wData as ISpecialCompetition)?.desciption?.hi ||
                              ''
                            }
                            onChange={handleInputChange}
                          />
                        </TabsContent>
                      </Tabs>

                      <FormItem className="space-y-3">
                        <FormLabel>Icon Image</FormLabel>
                        <FileUploader
                          value={iconImage ? [iconImage] : []}
                          onValueChange={(newFiles: any) => {
                            setIconImage(newFiles[0] || null);
                            handleInputChange({
                              target: {
                                name: 'iconImage',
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
                          {typeof (wData as ISpecialCompetition)?.mainSection
                            ?.iconImage === 'string' && (
                            <>
                              <div className="max-h-48 space-y-4">
                                <FileViewCard
                                  existingImageURL={
                                    (wData as ISpecialCompetition)?.mainSection
                                      ?.iconImage
                                  }
                                />
                              </div>
                            </>
                          )}
                        </>
                      </FormItem>
                      <FormItem className="space-y-3">
                        <FormLabel>Competition Image</FormLabel>
                        <FileUploader
                          value={competitionImage ? [competitionImage] : []}
                          onValueChange={(newFiles: any) => {
                            setCompetitionImage(newFiles[0] || null);
                            handleInputChange({
                              target: {
                                name: 'competitionImage',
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
                          {typeof (wData as ISpecialCompetition)?.mainSection
                            ?.competitionImage === 'string' && (
                            <>
                              <div className="max-h-48 space-y-4">
                                <FileViewCard
                                  existingImageURL={
                                    (wData as ISpecialCompetition)?.mainSection
                                      ?.competitionImage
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
                          <CustomTextField
                            name="title"
                            label="Icon Title"
                            placeholder="Enter your Title"
                            value={
                              (wData as ISpecialCompetition)?.mainSection?.title
                                ?.en || ''
                            }
                            onChange={handleInputChange}
                          />
                          <div className="my-4">
                            <CustomTextEditor
                              name="mainSection.competitonTitle.en"
                              // control={form.control}
                              label="Competiton Title"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.competitonTitle?.en || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.competitonTitle.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.competitonDesciption.en"
                              // control={form.control}
                              label="Competiton Desciption"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.competitonDesciption?.en || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.competitonDesciption.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.topic.en"
                              // control={form.control}
                              label="Topic"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.topic?.en || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.topic.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.topicDesciption.en"
                              // control={form.control}
                              label="Topic Desciption"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.topicDesciption?.en || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.topicDesciption.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                        </TabsContent>

                        <TabsContent value="Hindi">
                          <CustomTextField
                            name="title.hi"
                            // control={form.control}
                            label="Title Hindi"
                            value={
                              (wData as ISpecialCompetition)?.mainSection?.title
                                ?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'mainSection.title.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />

                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.competitonTitle.hi"
                              // control={form.control}
                              label="Description"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.competitonTitle?.hi || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.competitonTitle.hi',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.competitonDesciption.hi"
                              // control={form.control}
                              label="Description"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.competitonDesciption?.hi || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.competitonDesciption.hi',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.topic.hi"
                              // control={form.control}
                              label="Topic"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.topic?.hi || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.topic.hi',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="mb-4">
                            <CustomTextEditor
                              name="mainSection.topicDesciption.hi"
                              // control={form.control}
                              label="SubTitle"
                              value={
                                (wData as ISpecialCompetition)?.mainSection
                                  ?.topicDesciption?.hi || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'mainSection.topicDesciption.hi',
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
