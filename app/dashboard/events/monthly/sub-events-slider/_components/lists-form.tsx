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
  addEditEventSubSliderList,
  fetchSingleSliderSubEventList,
  IEventSubSlider,
  updateSilderSubEventListData
} from '@/redux/slices/events/utils/subEventSliderSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const subEventId = params.get('subEventId');

  console.log('The entity Id value is:', entityId, subEventId);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleSliderSubEventState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.sliderSubEvents);

  console.log('The wData value is:', wData);

  const [sliderImageUrl, setSliderImage] = React.useState<File | null>(null);
  const [appImage, setAppImage] = React.useState<File | null>(null);
  const [webMobImage, setWebMobImage] = React.useState<File | null>(null);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleSliderSubEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (subEventId) {
      dispatch(updateSilderSubEventListData({ ['subEventId']: subEventId }));
    }
    if (eventId) {
      dispatch(updateSilderSubEventListData({ ['eventId']: eventId }));
    }
  }, [subEventId, eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSilderSubEventListData({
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
    const requiredFields: (keyof IEventSubSlider)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventSubSlider)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventSubSlider]?: string } = {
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
      dispatch(addEditEventSubSliderList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/sub-events-slider?subEventId=${subEventId}`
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
            Monthly Event Sub Slider List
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
                placeholder="Enter the Monthly Event Slider Name"
                value={(wData as IEventSubSlider)?.name || ''}
                onChange={handleInputChange}
              />
              <CustomTextField
                name="sequence"
                label="Sequence"
                placeholder="Enter your Sequence"
                type="number"
                value={(wData as IEventSubSlider)?.sequence || ''}
                onChange={handleInputChange}
              />

              <FormItem className="space-y-3">
                <FormLabel>Web Desktop Image</FormLabel>
                <FileUploader
                  value={sliderImageUrl ? [sliderImageUrl] : []}
                  onValueChange={(newFiles: any) => {
                    setSliderImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'sliderImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (wData as IEventSubSlider)?.sliderImage ===
                  'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={(wData as IEventSubSlider)?.sliderImage}
                    />
                  </div>
                )}
              </FormItem>

              <FormItem className="space-y-3">
                <FormLabel>Web Mobile Image</FormLabel>
                <FileUploader
                  value={webMobImage ? [webMobImage] : []}
                  onValueChange={(newFiles: any) => {
                    setWebMobImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'webMobImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (wData as IEventSubSlider)?.webMobImage ===
                  'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={(wData as IEventSubSlider)?.webMobImage}
                    />
                  </div>
                )}
              </FormItem>

              <FormItem className="space-y-3">
                <FormLabel>App Image</FormLabel>
                <FileUploader
                  value={appImage ? [appImage] : []}
                  onValueChange={(newFiles: any) => {
                    setAppImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'appImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (wData as IEventSubSlider)?.appImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={(wData as IEventSubSlider)?.appImage}
                    />
                  </div>
                )}
              </FormItem>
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
