'use client';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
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
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Loader2 } from 'lucide-react';
import {
  addEditMeditationEventConfig,
  fetchMeditationEventConfig,
  IMeditationConfig,
  updateMeditationConfigData
} from '@/redux/slices/events/meditation/utils/meditationConfigSlice';

import CustomDropdown from '@/utils/CustomDropdown';
import { fetchSingleMeditationEventList } from '@/redux/slices/events/meditation/meditationEventSlice';

const Page = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const eventId = searchParams.get('eventId');

  console.log('The Event Id Value is:', eventId);
  const {
    meditationEventConfigState: { loading, addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.meditationEventConfig);

  const {
    singleMeditationEventState: { data }
  } = useAppSelector((state) => state.meditationEvents);

  const [giftLeftImage, setGiftLeftImage] = React.useState<File | null>(null);
  const [giftRightImage, setGiftRightImage] = React.useState<File | null>(null);
  const [giftBottomImage, setGiftBottomImage] = React.useState<File | null>(
    null
  );

  useEffect(() => {
    if (eventId) {
      dispatch(fetchMeditationEventConfig(eventId));
    }
  }, [eventId]);

  console.log('The cData value is Meditation Event Page Config:', cData);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSingleMeditationEventList(eventId));
      dispatch(updateMeditationConfigData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('The name and value is:', name, value);
    dispatch(
      updateMeditationConfigData({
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
    try {
      dispatch(addEditMeditationEventConfig(eventId)).then((response: any) => {
        if (!response?.error) {
          setGiftLeftImage(null);
          setGiftRightImage(null);
          setGiftBottomImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            {data?.name} Config Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <Card className="mx-auto mb-16 w-full p-8">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>Main video Section</CardTitle>
              </CardHeader>
              <CustomTextField
                name="mainVideoSection.videoLink"
                // control={form.control}
                label="Main Video Link"
                placeholder="Enter Main  Video Link"
                value={
                  (cData as IMeditationConfig)?.mainVideoSection?.videoLink
                }
                onChange={handleInputChange}
              />
            </Card>

            <Card className="mx-auto mb-16 w-full p-8">
              <CustomDropdown
                label="Header Type"
                name="headerType"
                required={true}
                placeholder="Select Header Type"
                value={(cData as IMeditationConfig)?.headerType}
                defaultValue={(cData as IMeditationConfig)?.headerType || ''}
                data={[
                  { _id: 'self', name: 'Self' },
                  { _id: 'common', name: 'Common' }
                ]}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'headerType',
                      value: value.value
                    }
                  })
                }
              />
            </Card>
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
};

export default Page;
