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
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomDropdown from '@/utils/CustomDropdown';
import {
  addEditSpecialEvnetConfig,
  fetchSpecialEventConfig,
  ISpecialConfig,
  updateSpecialConfigData
} from '@/redux/slices/events/special/specialConfigSlice';
import { fetchSingleSpecialEventList } from '@/redux/slices/events/special/specialEventSlice';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

const Page = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const eventId = searchParams.get('eventId');

  const {
    specialEventConfigState: { loading, addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.specialEventConfig);

  const {
    singleSpecialEventState: { data }
  } = useAppSelector((state) => state.specialEvents);

  useEffect(() => {
    dispatch(fetchSpecialEventConfig(eventId));
  }, []);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSingleSpecialEventList(eventId));
      dispatch(updateSpecialConfigData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSpecialConfigData({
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
      dispatch(addEditSpecialEvnetConfig(eventId)).then((response: any) => {
        if (!response?.error) {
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
            {/* About Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>ABOUT SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as ISpecialConfig)?.aboutSpecialEvent?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'aboutSpecialEvent.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
            </Card>

            {/* Extra Details Content Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>EXTRA DETAILS SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as ISpecialConfig)?.specialExtraDetailsSection
                      ?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'specialExtraDetailsSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  {(cData as ISpecialConfig)?.specialExtraDetailsSection
                    ?.active && (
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
                            name="specialExtraDetailsSection.title.en"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)
                                ?.specialExtraDetailsSection?.title?.en
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialExtraDetailsSection.shortDescription.en"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)
                                ?.specialExtraDetailsSection?.shortDescription
                                ?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialExtraDetailsSection.shortDescription.en',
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
                            name="specialExtraDetailsSection.title.hi"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)
                                ?.specialExtraDetailsSection?.title?.hi
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialExtraDetailsSection.shortDescription.hi"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)
                                ?.specialExtraDetailsSection?.shortDescription
                                ?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialExtraDetailsSection.shortDescription.hi',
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
                </form>
              </CardContent>
            </Card>

            {/* Special Cultural Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>CULTURAL SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as ISpecialConfig)?.specialCulturalSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'specialCulturalSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  {(cData as ISpecialConfig)?.specialCulturalSection
                    ?.active && (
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
                            name="specialCulturalSection.title.en"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)?.specialCulturalSection
                                ?.title?.en
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialCulturalSection.shortDescription.en"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)?.specialCulturalSection
                                ?.shortDescription?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialCulturalSection.shortDescription.en',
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
                            name="specialCulturalSection.title.hi"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)?.specialCulturalSection
                                ?.title?.hi
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialCulturalSection.shortDescription.hi"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)?.specialCulturalSection
                                ?.shortDescription?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialCulturalSection.shortDescription.hi',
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
                </form>
              </CardContent>
            </Card>

            {/* Mid Content Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>MID CONTENT SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as ISpecialConfig)?.specialMidSection?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'specialMidSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  {(cData as ISpecialConfig)?.specialMidSection?.active && (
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
                            name="specialMidSection.title.en"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)?.specialMidSection
                                ?.title?.en
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialMidSection.shortDescription.en"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)?.specialMidSection
                                ?.shortDescription?.en || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialMidSection.shortDescription.en',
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
                            name="specialMidSection.title.hi"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter Title"
                            value={
                              (cData as ISpecialConfig)?.specialMidSection
                                ?.title?.hi
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextEditor
                            name="specialMidSection.shortDescription.hi"
                            label="Short Description"
                            value={
                              (cData as ISpecialConfig)?.specialMidSection
                                ?.shortDescription?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'specialMidSection.shortDescription.hi',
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
                </form>
              </CardContent>
            </Card>

            {/* Compition Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>COMPETITON SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as ISpecialConfig)?.competitionSpecialEventSection
                      ?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'competitionSpecialEventSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
            </Card>

            {/* Video Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>VIDEO SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as ISpecialConfig)?.mainVideoSection?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'mainVideoSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                {(cData as ISpecialConfig)?.mainVideoSection?.active && (
                  <CustomTextField
                    name="mainVideoSection.videoLink"
                    placeholder="Event Video Link"
                    label="Video Link"
                    value={
                      (cData as ISpecialConfig)?.mainVideoSection?.videoLink ||
                      ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </CardContent>
            </Card>

            {/*  FAQ Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>FAQ'S SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as ISpecialConfig)?.faqSection?.active}
                  // onCheckedChange={handleToggle}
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
                  {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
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
                          label="Title"
                          value={
                            (cData as ISpecialConfig)?.faqSection?.title?.en ||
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
                          name="faqSection.title.en"
                          label="Title"
                          value={
                            (cData as ISpecialConfig)?.faqSection?.title?.hi ||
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

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/*  Why Join Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>WHY JOIN SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as ISpecialConfig)?.whyJoinEventSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'whyJoinEventSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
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
                          name="whyJoinEventSection.title.en"
                          label="Title"
                          value={
                            (cData as ISpecialConfig)?.whyJoinEventSection
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'whyJoinEventSection.title.en',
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
                          name="whyJoinEventSection.title.en"
                          label="Title"
                          value={
                            (cData as ISpecialConfig)?.whyJoinEventSection
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'whyJoinEventSection.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/*  Gallery's Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>GALLERY SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as ISpecialConfig)?.gallerySection?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'gallerySection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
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
                          name="gallerySection.title.en"
                          label="Gallery Title English"
                          value={
                            (cData as ISpecialConfig)?.gallerySection?.title
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'gallerySection.title.en',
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
                          name="gallerySection.title.en"
                          label="Gallery Title Hindi"
                          value={
                            (cData as ISpecialConfig)?.gallerySection?.title
                              ?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'gallerySection.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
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
