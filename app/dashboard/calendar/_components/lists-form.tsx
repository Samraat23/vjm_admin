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
import { Input } from '@/components/ui/input';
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
  addEditEventCalendarList,
  fetchEventCalendarList,
  fetchSingleEventCalendarList,
  ICalendar,
  updateEventCalendarListData
} from '@/redux/slices/calendar/calendarSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const eventId = params.get('eventId');
  const router = useRouter();

  const {
    singleEventCalendarState: {
      loading: eventCalendarLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.eventCalendar);

  console.log('The Data value is:', wData);

  const [bannerImage, setBannerImage] = React.useState<File | null>(null);

  const contentSubType = ['audio', 'video'];

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchEventCalendarList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchCategory = (inputValue: string) => {
    setCategoryQuery(inputValue);
    debouncedSearchCategory(inputValue);
  };

  const [tagQuery, setTagQuery] = React.useState<string>('');

  const debouncedSearchTags = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchTagList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchTag = (inputValue: string) => {
    setTagQuery(inputValue);
    debouncedSearchTags(inputValue);
  };

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleEventCalendarList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEventCalendarListData({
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
    const requiredFields: (keyof ICalendar)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ICalendar)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ICalendar]?: string } = {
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
      dispatch(addEditEventCalendarList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(`/dashboard/calendar`);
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
            Calendar Form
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
                placeholder="Enter your Calendar Name"
                value={(wData as ICalendar)?.name}
                onChange={handleInputChange}
              />
              <div className="grid grid-cols-2 gap-4">
                <div className="grid-cols-1">
                  <CustomTextField
                    name="startDateTime"
                    label="Event Start Date & Time"
                    type="datetime-local"
                    value={
                      (wData as ICalendar)?.startDateTime
                        ? new Date((wData as ICalendar)?.startDateTime || '')
                            .toISOString()
                            .slice(0, 16)
                        : ''
                    }
                    onChange={handleInputChange}
                  />
                </div>
                <div className="grid-cols-1">
                  <CustomTextField
                    name="endDateTime"
                    // control={form.control}
                    label="Event End Date"
                    type="datetime-local"
                    value={
                      (wData as ICalendar)?.endDateTime
                        ? new Date((wData as ICalendar)?.endDateTime || '')
                            .toISOString()
                            .slice(0, 16)
                        : ''
                    }
                    onChange={handleInputChange}
                  />
                </div>
              </div>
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
                  <div className="space-y-2">
                    <CustomTextField
                      name="content.title.en"
                      // control={form.control}
                      label="Calendar Event Title English"
                      placeholder="Calendar Event Title English"
                      value={(wData as ICalendar)?.content?.title?.en || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextEditor
                      name="content.shortDescription.en"
                      label="Calendar Event Short Description English"
                      value={
                        (wData as ICalendar)?.content?.shortDescription?.en ||
                        ''
                      }
                      onChange={(value: string) =>
                        handleInputChange({
                          target: {
                            name: 'content.shortDescription.en',
                            value: value,
                            type: 'text'
                          }
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    />
                  </div>
                </TabsContent>

                <TabsContent value="Hindi">
                  <div className="space-y-2">
                    <CustomTextField
                      name="content.title.hi"
                      // control={form.control}
                      label="Calendar Event Title Hindi"
                      placeholder="Calendar Event Title Hindi"
                      value={(wData as ICalendar)?.content?.title?.hi || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextEditor
                      name="content.shortDescription.hi"
                      label="Calendar Event Short Description Hindi"
                      value={
                        (wData as ICalendar)?.content?.shortDescription?.hi ||
                        ''
                      }
                      onChange={(value: string) =>
                        handleInputChange({
                          target: {
                            name: 'content.shortDescription.hi',
                            value: value,
                            type: 'text'
                          }
                        } as React.ChangeEvent<HTMLInputElement>)
                      }
                    />
                  </div>
                </TabsContent>
              </Tabs>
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
