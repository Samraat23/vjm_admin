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
import slugify from 'slugify';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import { Loader2 } from 'lucide-react';
import {
  addEditSpecialEventList,
  fetchSingleSpecialEventList,
  ISpecialEvent,
  updateSpecialEventListData
} from '@/redux/slices/events/special/specialEventSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleSpecialEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.specialEvents);

  const form = useForm();

  useEffect(() => {
    if (!entityId) {
      const name = (wData as ISpecialEvent)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateSpecialEventListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(wData as ISpecialEvent)?.name, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleSpecialEventList(entityId));
    }
  }, [entityId]);

  function formatDateTimeLocal(date: Date) {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSpecialEventListData({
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
    const requiredFields: (keyof ISpecialEvent)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ISpecialEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ISpecialEvent]?: string } = {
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
      dispatch(addEditSpecialEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/events/special/list');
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
            Special Event List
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
                              placeholder="Enter your special event title"
                              value={(wData as ISpecialEvent)?.name}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(wData as ISpecialEvent)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="links"
                              // control={form.control}
                              label="Links"
                              required={true}
                              placeholder="Enter your Video Links"
                              value={(wData as ISpecialEvent)?.links}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(wData as ISpecialEvent)?.sequence || ''}
                              onChange={handleInputChange}
                            />

                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="startDateTime"
                                  label="Event Start Date & Time"
                                  type="datetime-local"
                                  value={
                                    (wData as ISpecialEvent)?.startDateTime
                                      ? formatDateTimeLocal(
                                          new Date(
                                            (wData as ISpecialEvent)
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
                                    (wData as ISpecialEvent)?.endDateTime
                                      ? formatDateTimeLocal(
                                          new Date(
                                            (wData as ISpecialEvent)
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
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(wData as ISpecialEvent)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={(wData as ISpecialEvent)?.metaDescription}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (wData as ISpecialEvent)?.metaKeywords || ''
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
                                    name="title.en"
                                    // control={form.control}
                                    label="Title"
                                    // required={true}
                                    placeholder="Enter your Title"
                                    value={(wData as ISpecialEvent)?.title?.en}
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="shortDescription.en"
                                    // control={form.control}
                                    label="Event Short Description"
                                    placeholder="Enter Short Description"
                                    value={
                                      (wData as ISpecialEvent)?.shortDescription
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="fullDescription.en"
                                    // control={form.control}
                                    label="Event Full Description"
                                    placeholder="Enter Full Description"
                                    value={
                                      (wData as ISpecialEvent)?.fullDescription
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>

                              <TabsContent value="Hindi">
                                <>
                                  <CustomTextField
                                    name="title.hi"
                                    // control={form.control}
                                    label="Title"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as ISpecialEvent)?.title?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="shortDescription.hi"
                                    // control={form.control}
                                    label="Event Short Description"
                                    placeholder="Enter event location"
                                    value={
                                      (wData as ISpecialEvent)?.shortDescription
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="fullDescription.hi"
                                    // control={form.control}
                                    label="Event Full Description"
                                    placeholder="Enter Full Description"
                                    value={
                                      (wData as ISpecialEvent)?.fullDescription
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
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
