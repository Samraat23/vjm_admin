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
  IAnnuallyCompetition,
  updateCompetitionEventListData
} from '@/redux/slices/events/annually/utils/eventCompetitonSlice';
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
    singleCompetitionEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.annuallyCompetition);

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
    const requiredFields: (keyof IAnnuallyCompetition)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IAnnuallyCompetition)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IAnnuallyCompetition]?: string } = {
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
              `/dashboard/events/annually/competition?eventId=${eventId}`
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
            Annually Event Competition List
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
                      placeholder="Enter the Special Event Competition Name"
                      value={(wData as IAnnuallyCompetition)?.name || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="sequence"
                      label="Sequence"
                      placeholder="Enter your Sequence"
                      type="number"
                      value={(wData as IAnnuallyCompetition)?.sequence || ''}
                      onChange={handleInputChange}
                    />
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
                        {typeof (wData as IAnnuallyCompetition)?.iconImage ===
                          'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (wData as IAnnuallyCompetition)?.iconImage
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
                        {typeof (wData as IAnnuallyCompetition)
                          ?.competitionImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (wData as IAnnuallyCompetition)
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
                          name="content.title.en"
                          label="Title"
                          placeholder="Enter your Title"
                          value={
                            (wData as IAnnuallyCompetition)?.content?.title
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />

                        <div className="my-4">
                          <CustomTextEditor
                            name="content.competitonTitle.en"
                            // control={form.control}
                            label="Main Title"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.competitonTitle?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.competitonTitle.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.competitonDesciption.en"
                            // control={form.control}
                            label="Main Desciption"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.competitonDesciption?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.competitonDesciption.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.topic.en"
                            // control={form.control}
                            label="Top"
                            value={
                              (wData as IAnnuallyCompetition)?.content?.topic
                                ?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.topic.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.topicDesciption.en"
                            // control={form.control}
                            label="Topic Description"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.topicDesciption?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.topicDesciption.en',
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
                          name="content.title.hi"
                          label="Title"
                          placeholder="Enter your Title"
                          value={
                            (wData as IAnnuallyCompetition)?.content?.title
                              ?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                        <div className="my-4">
                          <CustomTextEditor
                            name="content.competitonTitle.hi"
                            // control={form.control}
                            label="Main Title"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.competitonTitle?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.competitonTitle.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.competitonDesciption.hi"
                            // control={form.control}
                            label="Main Desciption"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.competitonDesciption?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.competitonDesciption.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.topic.hi"
                            // control={form.control}
                            label="Top"
                            value={
                              (wData as IAnnuallyCompetition)?.content?.topic
                                ?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.topic.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        <div className="mb-4">
                          <CustomTextEditor
                            name="content.topicDesciption.hi"
                            // control={form.control}
                            label="Topic Description"
                            value={
                              (wData as IAnnuallyCompetition)?.content
                                ?.topicDesciption?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content.topicDesciption.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                      </TabsContent>
                    </Tabs>
                    <div className="flex gap-2 space-y-1">
                      <Label htmlFor="parent" className="space-x-3">
                        Button Status
                      </Label>
                      <Switch
                        className="!m-0"
                        checked={(wData as IAnnuallyCompetition)?.buttonStatus}
                        onCheckedChange={(checked: any) =>
                          handleInputChange({
                            target: {
                              type: 'checkbox',
                              name: 'buttonStatus',
                              checked
                            }
                          })
                        }
                        aria-label="Toggle Parent Status"
                      />
                    </div>
                    {(wData as IAnnuallyCompetition)?.buttonStatus && (
                      <div className="">
                        <CustomTextField
                          name="content.buttonText.en"
                          label="Button Text English"
                          placeholder="Enter your Button Text"
                          value={
                            (wData as IAnnuallyCompetition)?.content?.buttonText
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="content.buttonText.hi"
                          label="Button Text English"
                          placeholder="Enter your Button Text"
                          value={
                            (wData as IAnnuallyCompetition)?.content?.buttonText
                              ?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    )}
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
