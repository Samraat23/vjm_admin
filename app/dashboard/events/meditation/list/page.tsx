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
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditMeditationEventList,
  fetchMeditationEventList,
  IMeditationEvent,
  updateMeditationEventListData
} from '@/redux/slices/events/meditation/meditationEventSlice';
import CustomRadioSelector from '@/utils/CustomRadioSelector';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    meditationEventState: { loading, data: mData = [] }
  } = useAppSelector((state) => state.meditationEvents);
  const [backgroundImage, setBackgroundImage] = React.useState<File | null>(
    null
  );
  const [featheredImage, setFeatheredImage] = React.useState<File | null>(null);
  const [buttonIcon, setButtonIcon] = React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchMeditationEventList(null));
  }, []);

  const form = useForm({
    defaultValues: {}
  });

  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    dispatch(updateMeditationEventListData({ [name]: value }));
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateMeditationEventListData({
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
    const requiredFields: (keyof IMeditationEvent)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(mData as IMeditationEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IMeditationEvent]?: string } = {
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
      dispatch(addEditMeditationEventList(null)).then((response: any) => {
        if (!response?.error) {
          setButtonIcon(null);
          setFeatheredImage(null);
          setBackgroundImage(null);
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
            Meditation Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <div className="mx-auto mb-16 w-full">
                  <CardHeader className="flex flex-row items-center justify-center gap-10">
                    <CardTitle>HEADING SECTION</CardTitle>
                    <Switch
                      className="!m-0"
                      checked={(mData as IMeditationEvent)?.headerSectionStatus}
                      // onCheckedChange={handleToggle}
                      onCheckedChange={(checked: any) =>
                        handleInputChange({
                          target: {
                            type: 'checkbox',
                            name: 'headerSectionStatus',
                            checked
                          }
                        })
                      }
                      aria-label="Toggle Active Status"
                    />
                  </CardHeader>
                  {(mData as IMeditationEvent)?.headerSectionStatus && (
                    <Tabs defaultValue="english" className="mt-4 w-full">
                      <TabsList className="flex w-full space-x-2 p-0">
                        <TabsTrigger
                          value="english"
                          className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                        >
                          English
                        </TabsTrigger>
                        <TabsTrigger
                          value="hindi"
                          className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                        >
                          Hindi
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="english">
                        <div className="space-y-3">
                          <CustomTextField
                            name="headerContent.title.en"
                            label="Title"
                            placeholder="Enter your Title"
                            value={
                              (mData as IMeditationEvent)?.headerContent?.title
                                ?.en || ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="headerContent.shortDescription.en"
                            label="Short Description"
                            value={
                              (mData as IMeditationEvent)?.headerContent
                                ?.shortDescription?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'headerContent.shortDescription.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                      </TabsContent>

                      <TabsContent value="hindi">
                        <div className="space-y-3">
                          <CustomTextField
                            name="headerContent.title.hi"
                            placeholder="Enter your Title"
                            label="Title"
                            value={
                              (mData as IMeditationEvent)?.headerContent?.title
                                ?.hi || ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="headerContent.shortDescription.hi"
                            label="Short Description"
                            value={
                              (mData as IMeditationEvent)?.headerContent
                                ?.shortDescription?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'headerContent.shortDescription.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                      </TabsContent>
                    </Tabs>
                  )}
                </div>
                {/* <CustomRadioSelector
                  name="backgroundType"
                  control={form.control}
                  label="Image/Video"
                  options={[
                    { value: 'image', label: 'Image' },
                    { value: 'color', label: 'Color' }
                  ]}
                  onChange={handleDropdownChange}
                  value={(mData as IMeditationEvent)?.backgroundType || ''}
                /> */}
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
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
};

export default Page;
