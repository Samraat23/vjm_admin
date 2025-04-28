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
  addEditCustomEventList,
  fetchSingleCustomEventList,
  ICustomEvent,
  updateCustomEventListData
} from '@/redux/slices/events/custom/customEventSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventType = params.get('type');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleCustomEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.customEvents);

  const form = useForm();

  useEffect(() => {
    if (!entityId) {
      const name = (wData as ICustomEvent)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateCustomEventListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(wData as ICustomEvent)?.name, entityId]);

  useEffect(() => {
    if (eventType) {
      dispatch(updateCustomEventListData({ eventType: eventType }));
    }
  }, [eventType]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleCustomEventList(entityId));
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
      updateCustomEventListData({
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

  console.log('The Custom Event Value is:', wData);

  const handleSubmit = () => {
    const requiredFields: (keyof ICustomEvent)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ICustomEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ICustomEvent]?: string } = {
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
      dispatch(addEditCustomEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(`/dashboard/events/custom/list?type=${eventType}`);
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
            Custom{' '}
            {eventType
              ? eventType?.charAt(0)?.toUpperCase() + eventType?.slice(1)
              : ''}{' '}
            Event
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
                              placeholder="Enter your custom event title"
                              value={(wData as ICustomEvent)?.name}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(wData as ICustomEvent)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(wData as ICustomEvent)?.sequence || ''}
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(wData as ICustomEvent)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={(wData as ICustomEvent)?.metaDescription}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (wData as ICustomEvent)?.metaKeywords || ''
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
                                    value={(wData as ICustomEvent)?.title?.en}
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
                                      (wData as ICustomEvent)?.title?.hi || ''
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
