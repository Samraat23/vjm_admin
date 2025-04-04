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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomDropdown from '@/utils/CustomDropdown';
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';

import { Loader2 } from 'lucide-react';
import {
  addEditEventTestimonialList,
  fetchEventTestomonialList,
  fetchSingleTestimonialList,
  IEventTestimonial,
  updateEventTestimonialListData
} from '@/redux/slices/events/utils/eventTestimonial';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const eventId = params.get('eventId');
  const router = useRouter();

  const {
    singleEventTestimonialState: {
      loading: eventTestimonialLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.eventTestimonial);

  console.log('The Data value is:', wData);

  // const {
  //   tagListState: {
  //     loading: tagListLoading,
  //     data: tagsList = []
  //     // pagination: { totalCount }
  //   }
  // } = useAppSelector((state) => state.tags);
  // const [bannerImage, setBannerImage] = React.useState<File | null>(null);

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchEventTestomonialList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  // const handleSearchCategory = (inputValue: string) => {
  //   setCategoryQuery(inputValue);
  //   debouncedSearchCategory(inputValue);
  // };

  // Code for the Multiple Selection on Search For Tags DropDown
  const [tagQuery, setTagQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  // const debouncedSearchTags = React.useCallback(
  //   debounce((query) => {
  //     if (query) {
  //       dispatch(fetchTagList({ field: 'name', keyword: query }));
  //     }
  //   }, 800),
  //   [dispatch]
  // );
  // Handle search input change
  // const handleSearchTag = (inputValue: string) => {
  //   setTagQuery(inputValue);
  //   debouncedSearchTags(inputValue);
  // };

  // useEffect for Fetching the Dropdown data
  useEffect(() => {
    dispatch(fetchEventTestomonialList());
  }, []);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleTestimonialList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEventTestimonialListData({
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
    const requiredFields: (keyof IEventTestimonial)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventTestimonial)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventTestimonial]?: string } = {
        name: 'name'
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
      dispatch(addEditEventTestimonialList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/event-testimonial?eventId=${eventId}`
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

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly Event Testimonial List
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
                  <CardHeader>
                    <CardTitle className="text-left text-lg font-bold">
                      GENERAL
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
                          label="Title"
                          required={true}
                          placeholder="Enter your monthly event title"
                          value={(wData as IEventTestimonial)?.name}
                          onChange={handleInputChange}
                        />

                        <CustomTextField
                          name="sequence"
                          // control={form.control}
                          label="Sequence"
                          placeholder="Enter your Sequence"
                          type="number"
                          value={(wData as IEventTestimonial)?.sequence || ''}
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="videoLink"
                          // control={form.control}
                          label="Testimonial Video Link"
                          placeholder="Enter your video testimonial Link"
                          value={(wData as IEventTestimonial)?.videoLink}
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
                            <>
                              <CustomTextField
                                name="testimonial.content.en"
                                // control={form.control}
                                label="Testifier or Witness Name"
                                placeholder="Enter the Testifier or Wistness Name"
                                value={
                                  (wData as IEventTestimonial)?.testimonial
                                    ?.content?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </>
                          </TabsContent>

                          <TabsContent value="Hindi">
                            <>
                              <CustomTextField
                                name="testimonial.content.hi"
                                // control={form.control}
                                label="Testifier or Witness Name"
                                placeholder="Enter the Testifier or Wistness Name"
                                value={
                                  (wData as IEventTestimonial)?.testimonial
                                    ?.content?.hi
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
