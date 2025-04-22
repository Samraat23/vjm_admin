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
  addEditAnnuallyEventConfig,
  fetchAnnuallyEventConfig,
  IAnnuallyConfig,
  updateAnnuallyConfigData
} from '@/redux/slices/events/annually/utils/annuallyConfigSlice';
import { fetchSingleAnnuallyEventList } from '@/redux/slices/events/annually/utils/annuallyEventSlice';

const Page = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const eventId = searchParams.get('eventId');

  console.log('The Event Id Value is:', eventId);
  const {
    annuallyEventConfigState: { loading, addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.annuallyEventConfig);

  const {
    singleAnnuallyEventState: { data }
  } = useAppSelector((state) => state.annuallyEvents);

  const [giftLeftImage, setGiftLeftImage] = React.useState<File | null>(null);
  const [giftRightImage, setGiftRightImage] = React.useState<File | null>(null);
  const [giftBottomImage, setGiftBottomImage] = React.useState<File | null>(
    null
  );

  useEffect(() => {
    if (eventId) {
      dispatch(fetchAnnuallyEventConfig(eventId));
    }
  }, [eventId]);

  console.log('The cData value is Annual Event Page Config:', cData);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSingleAnnuallyEventList(eventId));
      dispatch(updateAnnuallyConfigData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('The name and value is:', name, value);
    dispatch(
      updateAnnuallyConfigData({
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
      dispatch(addEditAnnuallyEventConfig(eventId)).then((response: any) => {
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
                value={(cData as IAnnuallyConfig)?.mainVideoSection?.videoLink}
                onChange={handleInputChange}
              />
            </Card>
            {/*  FAQ's Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>FREQUENTLY ASKED QUESTION SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IAnnuallyConfig)?.faqSection?.active}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'faqSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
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
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="faqSection.title.en"
                          label="FAQ's Title English"
                          value={
                            (cData as IAnnuallyConfig)?.faqSection?.title?.en ||
                            ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'faqSection.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="faqSection.title.hi"
                          label="FAQ's Title Hindi"
                          value={
                            (cData as IAnnuallyConfig)?.faqSection?.title?.hi ||
                            ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'faqSection.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/* Gift Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>GIFT SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IAnnuallyConfig)?.giftSection?.active}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'giftSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <h3 className="text-lg font-medium">Gift Section Images</h3>

                  {/* Left Image - Always shown */}
                  <FormItem className="space-y-3">
                    <FormLabel>Left Image</FormLabel>
                    <FileUploader
                      value={giftLeftImage ? [giftLeftImage] : []}
                      onValueChange={(newFiles: any) => {
                        setGiftLeftImage(newFiles[0] || null);
                        handleInputChange({
                          target: {
                            name: 'giftSection.leftImage',
                            type: 'file',
                            files: newFiles
                          }
                        });
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof (cData as IAnnuallyConfig)?.giftSection
                      ?.leftImage === 'string' &&
                      (cData as IAnnuallyConfig)?.giftSection?.leftImage && (
                        <div className="max-h-48 space-y-4">
                          <FileViewCard
                            existingImageURL={
                              (cData as IAnnuallyConfig)?.giftSection?.leftImage
                            }
                          />
                        </div>
                      )}
                  </FormItem>

                  {/* Right Image - Always shown */}
                  <FormItem className="space-y-3">
                    <FormLabel>Right Image</FormLabel>
                    <FileUploader
                      value={giftRightImage ? [giftRightImage] : []}
                      onValueChange={(newFiles: any) => {
                        setGiftRightImage(newFiles[0] || null);
                        handleInputChange({
                          target: {
                            name: 'giftSection.rightImage',
                            type: 'file',
                            files: newFiles
                          }
                        });
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof (cData as IAnnuallyConfig)?.giftSection
                      ?.rightImage === 'string' &&
                      (cData as IAnnuallyConfig)?.giftSection?.rightImage && (
                        <div className="max-h-48 space-y-4">
                          <FileViewCard
                            existingImageURL={
                              (cData as IAnnuallyConfig)?.giftSection
                                ?.rightImage
                            }
                          />
                        </div>
                      )}
                  </FormItem>

                  {/* Bottom Image - Always shown */}
                  <FormItem className="space-y-3">
                    <FormLabel>Bottom Image</FormLabel>
                    <FileUploader
                      value={giftBottomImage ? [giftBottomImage] : []}
                      onValueChange={(newFiles: any) => {
                        setGiftBottomImage(newFiles[0] || null);
                        handleInputChange({
                          target: {
                            name: 'giftSection.bottomImage',
                            type: 'file',
                            files: newFiles
                          }
                        });
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof (cData as IAnnuallyConfig)?.giftSection
                      ?.bottomImage === 'string' &&
                      (cData as IAnnuallyConfig)?.giftSection?.bottomImage && (
                        <div className="max-h-48 space-y-4">
                          <FileViewCard
                            existingImageURL={
                              (cData as IAnnuallyConfig)?.giftSection
                                ?.bottomImage
                            }
                          />
                        </div>
                      )}
                  </FormItem>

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
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="giftSection.content.title.en"
                          label="Gift Section Title English"
                          value={
                            (cData as IAnnuallyConfig)?.giftSection?.content
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'giftSection.content.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="giftSection.content.ShortDescription.en"
                          label="Gift Section Description English"
                          value={
                            (cData as IAnnuallyConfig)?.giftSection?.content
                              ?.ShortDescription?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="giftSection.content.title.hi"
                          label="Gift Section Title Hindi"
                          value={
                            (cData as IAnnuallyConfig)?.giftSection?.content
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'giftSection.content.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="giftSection.content.ShortDescription.hi"
                          label="Gift Section Description Hindi"
                          value={
                            (cData as IAnnuallyConfig)?.giftSection?.content
                              ?.ShortDescription?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/*  Benefits Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>Benefits Section</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IAnnuallyConfig)?.benefitsSection?.active}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'benefitsSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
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
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="benefitsSection.title.en"
                          label="Benefits Title English"
                          value={
                            (cData as IAnnuallyConfig)?.benefitsSection?.title
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'benefitsSection.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="benefitsSection.title.hi"
                          label="Benefits Title Hindi"
                          value={
                            (cData as IAnnuallyConfig)?.benefitsSection?.title
                              ?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'benefitsSection.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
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
