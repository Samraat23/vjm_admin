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
  addEditEventScheduleList,
  fetchSingleEventScheduleList,
  IEventSchedule,
  updateEventScheduleListData
} from '@/redux/slices/events/utils/eventScheduleSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const subEventId = params.get('subEventId');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleEventScheduleState: { addEditLoading, data: eData }
  } = useAppSelector((state) => state.eventSchedule);

  const [logoImage, setLogoImage] = React.useState<File | null>(null);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleEventScheduleList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (subEventId) {
      dispatch(updateEventScheduleListData({ ['subEventId']: subEventId }));
    }
    if (eventId) {
      dispatch(updateEventScheduleListData({ ['eventId']: eventId }));
    }
  }, [subEventId, eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEventScheduleListData({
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
    const requiredFields: (keyof IEventSchedule)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(eData as IEventSchedule)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventSchedule]?: string } = {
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
      dispatch(addEditEventScheduleList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/event-schedule?subEventId=${subEventId}`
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
            Monthly Event Schedule
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <CustomTextField
                name="name"
                label="Name"
                required={true}
                placeholder="Enter the Monthly Event Shedule Name"
                value={(eData as IEventSchedule)?.name || ''}
                onChange={handleInputChange}
              />
              <CustomTextField
                name="sequence"
                label="Sequence"
                placeholder="Enter your Sequence"
                type="number"
                value={(eData as IEventSchedule)?.sequence || ''}
                onChange={handleInputChange}
              />

              <FormItem className="space-y-3">
                <FormLabel>Logo Image</FormLabel>
                <FileUploader
                  value={logoImage ? [logoImage] : []}
                  onValueChange={(newFiles: any) => {
                    setLogoImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'logoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (eData as IEventSchedule)?.logoImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={(eData as IEventSchedule)?.logoImage}
                    />
                  </div>
                )}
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
                  <>
                    <CustomTextField
                      name="content.title.en"
                      label="Title"
                      placeholder="Enter your Title"
                      value={
                        (eData as IEventSchedule)?.content?.title?.en || ''
                      }
                      onChange={handleInputChange}
                    />
                    <CustomTextEditor
                      name="content.location.en"
                      label="Location"
                      value={
                        (eData as IEventSchedule)?.content?.location?.en || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'content.location.en',
                            value: value,
                            type: 'text'
                          }
                        })
                      }
                    />
                    <CustomTextEditor
                      name="content.dateTime.en"
                      label="Date & Time"
                      value={
                        (eData as IEventSchedule)?.content?.dateTime?.en || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'content.dateTime.en',
                            value: value,
                            type: 'text'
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
                      label="Title"
                      placeholder="Enter your Title"
                      value={
                        (eData as IEventSchedule)?.content?.title?.hi || ''
                      }
                      onChange={handleInputChange}
                    />
                    <CustomTextEditor
                      name="content.location.hi"
                      label="Location"
                      value={
                        (eData as IEventSchedule)?.content?.location?.hi || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'content.location.hi',
                            value: value,
                            type: 'text'
                          }
                        })
                      }
                    />
                    <CustomTextEditor
                      name="content.dateTime.hi"
                      label="Date & Time"
                      value={
                        (eData as IEventSchedule)?.content?.dateTime?.hi || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'content.dateTime.hi',
                            value: value,
                            type: 'text'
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
