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
import {
  addEditMonthlySubEventList,
  fetchMonthlySubEventList,
  fetchSingleMonthlySubEventList,
  IMonthlySubEvent,
  updateMonthlySubEventListData
} from '@/redux/slices/events/monthly/monthlySubEventSlice';
import { Loader2 } from 'lucide-react';
import CustomTextEditor from '@/utils/CustomTextEditor';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  console.log('The Event Id Value is:', eventId);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleMonthlySubEventState: { addEditLoading, data: eData }
  } = useAppSelector((state) => state.monthlySubEvents);

  useEffect(() => {
    if (!entityId) {
      const name = (eData as IMonthlySubEvent)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateMonthlySubEventListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(eData as IMonthlySubEvent)?.name, entityId]);

  // useEffect for Fetching the Dropdown data
  useEffect(() => {
    dispatch(fetchMonthlySubEventList());
  }, []);

  useEffect(() => {
    if (eventId) {
      dispatch(updateMonthlySubEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm();

  console.log('The eData value is:', eData as IMonthlySubEvent);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleMonthlySubEventList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateMonthlySubEventListData({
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

  function formatDateTimeLocal(date: Date) {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  const handleSubmit = () => {
    const requiredFields: (keyof IMonthlySubEvent)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(eData as IMonthlySubEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IMonthlySubEvent]?: string } = {
        name: 'Name',
        slug: 'Slug'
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
      dispatch(addEditMonthlySubEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/sub-events-list?eventId=${eventId}`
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

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly Sub Events List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="seo" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="seo"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      GENERAL & SEO
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          GENERAL & SEO DETAILS
                        </CardTitle>
                      </CardHeader>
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
                              placeholder="Enter your monthly sub event name"
                              value={(eData as IMonthlySubEvent)?.name}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(eData as IMonthlySubEvent)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="shortDescription"
                              // control={form.control}
                              label="Short Description"
                              required={true}
                              placeholder="Enter your Wisdom Podcast Episode Short Description"
                              value={
                                (eData as IMonthlySubEvent)?.shortDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={
                                (eData as IMonthlySubEvent)?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="link"
                              // control={form.control}
                              label="Link"
                              placeholder="Enter your sub event/program link"
                              value={(eData as IMonthlySubEvent)?.link || ''}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="videoLink"
                              // control={form.control}
                              label="Video Link"
                              placeholder="Enter your sub event/program Video Link"
                              value={
                                (eData as IMonthlySubEvent)?.videoLink || ''
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="locationLink"
                              // control={form.control}
                              label="Location Link"
                              placeholder="Enter your sub event/program Location Link"
                              value={
                                (eData as IMonthlySubEvent)?.locationLink || ''
                              }
                              onChange={handleInputChange}
                            />
                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="startDateTime"
                                  label="Event Start Date & Time"
                                  type="datetime-local"
                                  value={
                                    (eData as IMonthlySubEvent)?.startDateTime
                                      ? formatDateTimeLocal(
                                          new Date(
                                            (eData as IMonthlySubEvent)
                                              ?.startDateTime || ''
                                          )
                                        )
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="endDateTime"
                                  label="Event End Date"
                                  type="datetime-local"
                                  value={
                                    (eData as IMonthlySubEvent)?.endDateTime
                                      ? formatDateTimeLocal(
                                          new Date(
                                            (eData as IMonthlySubEvent)
                                              ?.endDateTime || ''
                                          )
                                        )
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                            <CustomTextField
                              name="contact"
                              // control={form.control}
                              label="Contact"
                              placeholder="Enter your Contact"
                              value={(eData as IMonthlySubEvent)?.contact}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(eData as IMonthlySubEvent)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={
                                (eData as IMonthlySubEvent)?.metaDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (eData as IMonthlySubEvent)?.metaKeywords || ''
                              }
                              onChange={handleInputChange}
                            />
                            <Tabs
                              defaultValue="English"
                              className="mt-4 w-full"
                            >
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
                                  <CustomTextField
                                    name="content.title.en"
                                    // control={form.control}
                                    label="Event Title "
                                    placeholder="Enter Event Title"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.title?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.location.en"
                                    // control={form.control}
                                    label="Event location"
                                    placeholder="Enter Location"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.location?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.date.en"
                                    label="Event Date"
                                    placeholder="Enter Date"
                                    value={
                                      (eData as IMonthlySubEvent)?.content?.date
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.time.en"
                                    label="Event Time"
                                    placeholder="Enter Time"
                                    value={
                                      (eData as IMonthlySubEvent)?.content?.time
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />

                                  <CustomTextEditor
                                    name="content.about.en"
                                    label="Sub Event About English"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.about?.en || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'content.about.en',
                                          type: 'text',
                                          value: value
                                        }
                                      })
                                    }
                                  />
                                </>
                              </TabsContent>
                              <TabsContent value="Hindi">
                                <>
                                  <CustomTextField
                                    name="content.title.hi"
                                    label="Event Title "
                                    placeholder="Enter Event Title"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.title?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.location.hi"
                                    label="Event location"
                                    placeholder="Enter Location"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.location?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.date.hi"
                                    label="Event Date"
                                    placeholder="Enter Date"
                                    value={
                                      (eData as IMonthlySubEvent)?.content?.date
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="content.time.hi"
                                    label="Event Time"
                                    placeholder="Enter Time"
                                    value={
                                      (eData as IMonthlySubEvent)?.content?.time
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextEditor
                                    name="content.about.hi"
                                    label="Sub Event About Hindi"
                                    value={
                                      (eData as IMonthlySubEvent)?.content
                                        ?.about?.hi || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'content.about.hi',
                                          type: 'text',
                                          value: value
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
                  </TabsContent>
                </Tabs>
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
