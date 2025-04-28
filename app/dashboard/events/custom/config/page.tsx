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
  addEditCustomEventConfig,
  fetchCustomEventConfig,
  ICustomConfig,
  updateCustomConfigData
} from '@/redux/slices/events/custom/utils/customConfigSlice';
import { fetchSingleCustomEventList } from '@/redux/slices/events/custom/customEventSlice';
import CustomDropdown from '@/utils/CustomDropdown';

const Page = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const eventId = searchParams.get('eventId');

  console.log('The Event Id Value is:', eventId);
  const {
    customEventConfigState: { loading, addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.customConfig);

  const {
    singleCustomEventState: { data }
  } = useAppSelector((state) => state.customEvents);

  const [giftLeftImage, setGiftLeftImage] = React.useState<File | null>(null);
  const [giftRightImage, setGiftRightImage] = React.useState<File | null>(null);
  const [giftBottomImage, setGiftBottomImage] = React.useState<File | null>(
    null
  );

  useEffect(() => {
    if (eventId) {
      dispatch(fetchCustomEventConfig(eventId));
    }
  }, [eventId]);

  console.log('The cData value is Annual Event Page Config:', cData);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSingleCustomEventList(eventId));
      dispatch(updateCustomConfigData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('The name and value is:', name, value);
    dispatch(
      updateCustomConfigData({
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
      dispatch(addEditCustomEventConfig(eventId)).then((response: any) => {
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
              <CustomDropdown
                label="Header Type"
                name="headerType"
                required={true}
                placeholder="Select Header Type"
                value={(cData as ICustomConfig)?.headerType}
                defaultValue={(cData as ICustomConfig)?.headerType || ''}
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
