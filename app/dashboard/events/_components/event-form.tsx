'use client';
import { FileUploader } from '@/components/file-uploader';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addEditEvent,
  IEvent,
  updateEventData
} from '@/redux/slices/eventSlice';
import CustomDropdown from '@/utils/CusomDropdown';
import { DatePickerWithRange } from '@/utils/CustomDataRangePicker';
import CustomDateField from '@/utils/CustomDateField';
import CustomRadioSelector from '@/utils/CustomRadioSelector';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export default function EventForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleEventState: { loading, data: eData }
  } = useAppSelector((state) => state.event);

  const {
    eventListState: {
      loading: eventListLoading,
      data: eventData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.event);

  const {
    moduleListState: { loading: mLoading, data: mData = {} }
  } = useAppSelector((state) => state.module);
  const [files, setFiles] = React.useState<File[]>([]);

  const form = useForm<IEvent>({
    defaultValues: {
      title: '',
      shortdescription: '',
      eventType: '',
      start_Date: '',
      end_Date: '',
      eventSchedule: '',
      isPaid: ''
    }
  });

  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    console.log('This is handle down value', value);
    dispatch(
      updateEventData({ [name]: value }) // .then(handleReduxResponse());
    );
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log(`${name} : ${value}`);

    dispatch(
      updateEventData({
        [name]:
          type === 'file'
            ? files?.[0]
            : type === 'checkbox'
            ? checked
            : type === 'number'
            ? Number(value)
            : value
      })
    );
  };

  function onSubmit() {
    dispatch(addEditEvent(entityId || null))
      .then((response) => {
        if (response.payload.success) {
          router.push('/dashboard/events');
          toast.success('Successfully....');
        }
      })
      .catch((err: any) => toast.error('Error:', err));
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      // Convert FileList to an array and update state
      setFiles(Array.from(event.target.files));
    }
  };

  useEffect(() => {
    console.log(`this is a Files ${files} or files ${files.length}`);
    if (files && files?.length > 0) {
      dispatch(updateEventData({ image: files }));
    }
  }, [files, dispatch]);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Event Infomation
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <CustomTextField
                  name="title"
                  control={form.control}
                  label="Event Title"
                  placeholder="Enter your Event Name"
                  value={(eData as IEvent)?.title}
                  onChange={handleInputChange}
                />

                <CustomDropdown
                  control={form.control}
                  label="Event Type"
                  name="eventType"
                  placeholder="Select a Type of Event"
                  value={form.getValues('eventType')}
                  defaultValue={form.getValues('eventType') || ''}
                  loading={eventListLoading ?? false}
                  data={[
                    { name: 'Online', _id: 'online' },
                    { name: 'Offline', _id: 'offline' }
                  ]}
                  onChange={handleDropdownChange}
                />
                <CustomDropdown
                  control={form.control}
                  label="Event Schedule"
                  name="eventSchedule"
                  placeholder="Select Schedule"
                  loading={eventListLoading ?? false}
                  data={[
                    { name: 'Months', _id: 'months' },
                    { name: 'Year', _id: 'year' },
                    { name: 'Date', _id: 'date' }
                  ]}
                  onChange={handleDropdownChange}
                />

                <CustomRadioSelector
                  name="isPaid"
                  control={form.control}
                  // value = {'admin'}
                  label="Paid/Free"
                  options={[
                    { value: 'free', label: 'Free' },
                    { value: 'paid', label: 'Paid' }
                  ]}
                  onChange={handleDropdownChange}
                />
              </div>
              {/* <DatePickerWithRange
                defaultRange={{
                  from: new Date(2022, 1, 1),
                  to: new Date(2023, 1, 10)
                }}
                minDate={new Date(2023, 0, 1)}
                maxDate={new Date(2023, 11, 31)}
                onDateChange={(range) => console.log('Selected Range:', range)}
              /> */}
              <CustomTextField
                name="shortdescription"
                control={form.control}
                label="Short Description"
                value={(eData as IEvent)?.shortdescription}
                onChange={handleInputChange}
                multiple={true}
              />
              <FormItem className="space-y-3">
                <FormLabel>Image</FormLabel>
                <FileUploader
                  // value={files}
                  onValueChange={setFiles}
                  onChange={handleFileChange}
                  accept={{ 'image/*': [] }}
                  multiple
                  maxSize={1024 * 1024 * 2}
                />
              </FormItem>

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
