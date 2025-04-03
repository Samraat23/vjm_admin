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
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  addEditWisdomConfigPage,
  fetchWisdomConfigPage,
  IWisdomConfigPage,
  updateWisdomConfigPage
} from '@/redux/slices/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { IPublicationCategory } from '@/redux/slices/publication/categorySlice';
import CustomDropdown from '@/utils/CustomDropdown';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    wisdomPageConfigState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.config);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [appBannerImage, setAppBannerImage] = React.useState<File | null>(null);
  const [advertisementImage, setAdvertisementImage] =
    React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchWisdomConfigPage(null));
  }, []);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateWisdomConfigPage({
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
    const requiredFields: (keyof IWisdomConfigPage)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IWisdomConfigPage)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IWisdomConfigPage]?: string } = {
        metaTitle: 'metaTitle',
        metaDescription: 'metaDescription',
        metaKeyword: 'metaKeywords'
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
      dispatch(addEditWisdomConfigPage(null)).then((response: any) => {
        if (!response?.error) {
          setAppBannerImage(null);
          setMobBannerImage(null);
          setDeskBannerImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  const [videoLinks, setVideoLinks] = React.useState<string[]>(['']);

  console.log('The videoLink value is:', videoLinks);

  const handleAddLink = () => {
    setVideoLinks([...videoLinks, '']);
  };

  const handleRemoveLink = (index: number) => {
    if (videoLinks.length > 1) {
      setVideoLinks(videoLinks.filter((_, i) => i !== index));
    }
  };

  const handleVideoLinkChange = (index: number, value: string) => {
    const newLinks = [...videoLinks];
    newLinks[index] = value;
    setVideoLinks(newLinks);
  };

  const textAlignment = [
    { name: 'Left', _id: 'left' },
    { name: 'Center', _id: 'center' },
    { name: 'Right', _id: 'right' }
  ];

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            {'Event Name'} Config Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            {/* Timer CountDown Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>TIMER COUNTDOWN SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                      <>
                        <CustomTextEditor
                          name="timer.title"
                          label="Timer Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="shortDescription"
                          // control={form.control}
                          label="Timer Short Description English"
                          placeholder="Enter timer short description"
                          value={(cData as IWisdomConfigPage)?.metaDescription}
                          onChange={handleInputChange}
                        />
                      </>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <>
                        <CustomTextEditor
                          name="timer.title"
                          label="Timer Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="shortDescription"
                          // control={form.control}
                          label="Timer Short Description"
                          placeholder="Enter timer short description"
                          value={(cData as IWisdomConfigPage)?.metaDescription}
                          onChange={handleInputChange}
                        />
                      </>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/*  About the Event and Muliple Video Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>ABOUT EVENT AND MULTIPLE VIDEO SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                  <div className="space-y-3">
                    <label className="font-medium">Video Links</label>
                    {videoLinks?.map((link, index) => (
                      <div key={index} className="flex items-center gap-2">
                        <Input
                          type="text"
                          placeholder="Enter video link"
                          value={link}
                          onChange={(e) =>
                            handleVideoLinkChange(index, e.target.value)
                          }
                        />
                        <Button
                          type="button"
                          variant={'default'}
                          onClick={handleAddLink}
                          className="px-3 text-white hover:bg-green-500"
                        >
                          +
                        </Button>
                        {videoLinks.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => handleRemoveLink(index)}
                            className="bg-gray-400 px-3 text-white hover:bg-red-500"
                          >
                            -
                          </Button>
                        )}
                      </div>
                    ))}
                  </div>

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
                      <>
                        <CustomTextEditor
                          name="timer.title"
                          label="Video Section Content"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                      </>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <>
                        <CustomTextEditor
                          name="timer.title"
                          label="Timer Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="shortDescription"
                          // control={form.control}
                          label="Timer Short Description"
                          placeholder="Enter timer short description"
                          value={(cData as IWisdomConfigPage)?.metaDescription}
                          onChange={handleInputChange}
                        />
                      </>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/* Upcoming / Recent Program Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>UPCOMING / RECENT PROGRAM SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                          name="timer.title"
                          label="Upcoming / Recent Program Section English Title"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="Upcoming / Recent Program Section Hindi Title"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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

            {/*  Overview Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>OVERVIEW SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                  <div className="space-y-2  pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>Overview Background Image (Web)</FormLabel>
                      <FileUploader
                        value={deskBannerImage ? [deskBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setDeskBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.desk_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                    <FormItem className="space-y-3">
                      <FormLabel>Overview Background Image (App)</FormLabel>
                      <FileUploader
                        value={mobBannerImage ? [mobBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setMobBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.mob_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        // onUpload={handleInputChange}
                        accept={{ 'image/*': [] }}
                        // maxFiles={2}
                        maxSize={1024 * 1024 * 2}
                        // multiple
                      />
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.mob_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    .mob_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                  </div>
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
                          name="timer.title"
                          label="Overview Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="timer.title"
                          label="Overview Description English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomDropdown
                          // control={form.control}
                          label="Text Alignment"
                          name="overview.textAlignment"
                          placeholder="Select the Text Alignment"
                          value={
                            (cData as IWisdomConfigPage)?.prefered_language ||
                            ''
                          }
                          defaultValue={
                            (cData as IWisdomConfigPage)?.prefered_language ||
                            ''
                          }
                          data={textAlignment}
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overview.textAlignment',
                                value: value.value
                              }
                            })
                          }
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="timer.title"
                          label="Overview Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="timer.title"
                          label="Overview Description English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomDropdown
                          // control={form.control}
                          label="Text Alignment"
                          name="overview.textAlignment"
                          placeholder="Select the Text Alignment"
                          value={
                            (cData as IWisdomConfigPage)?.prefered_language ||
                            ''
                          }
                          defaultValue={
                            (cData as IWisdomConfigPage)?.prefered_language ||
                            ''
                          }
                          data={textAlignment}
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overview.textAlignment',
                                value: value.value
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

            {/* Details Common Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>DETAIL COMMON SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                          name="timer.title"
                          label="Common Detail Section English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="Common Detail Section Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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

            {/* Main Video Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>MAIN VIDEO SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <CustomTextField
                    name="videoLink"
                    label="Video Link"
                    value={''}
                    onChange={handleInputChange}
                  />
                </form>
              </CardContent>
            </Card>

            {/* VJM Calendar Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>EVENT CALENDAR SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                          name="timer.title"
                          label="Calendar Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="Calendar Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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

            {/* Upcoming Events Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>UPCOMING EVENTS SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                          name="timer.title"
                          label="Upcoming Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="Upcoming Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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

            {/*  FAQ's Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>FREQUENTLY ASKED QUESTION SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                  <div className="space-y-2  pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>FAQ Title Bottom Border Image</FormLabel>
                      <FileUploader
                        value={deskBannerImage ? [deskBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setDeskBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.desk_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                  </div>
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
                          name="timer.title"
                          label="FAQ's Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="FAQ Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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

            {/*  Testimonial Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>TESTIMONIAL SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                          name="timer.title"
                          label="Testimonial Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Overview Description English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="timer.title"
                          label="Testimonial Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Overview Description Hindi"
                          value={
                            (cData as IPublicationCategory)?.web
                              ?.shortDescription?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/* Articles, News & Blog Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>ARTICLES, NEWS & BLOG SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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

                  <div className="space-y-2 p-6 pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Article, News & Blog Section Logo Icon Image
                      </FormLabel>
                      <FileUploader
                        value={deskBannerImage ? [deskBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setDeskBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.desk_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                  </div>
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
                        <CustomTextField
                          name="timer.title"
                          label="Title Align with Logo Image English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Articles, News & Blog Section Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextField
                          name="timer.title"
                          label="Title Align with Logo Image Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Articles, News & Blog Section Title  Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>

                  {/* </div> */}
                </form>
              </CardContent>
            </Card>

            {/* Social Impact Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>SOCIAL IMPACT SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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

                  <div className="space-y-2 p-6 pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Social Impact Section Logo Icon Image
                      </FormLabel>
                      <FileUploader
                        value={deskBannerImage ? [deskBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setDeskBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.desk_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                  </div>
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
                        <CustomTextField
                          name="timer.title"
                          label="Title Align with Logo Image English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Social Impact Section Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextField
                          name="timer.title"
                          label="Title Align with Logo Image Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="timer.title"
                          label="Social Impact Section Title  Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/*  FAQ's Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>GALLERY SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IPublicationCategory)?.web?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'web.active',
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
                  <div className="space-y-2  pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>Gallery Section Logo Image</FormLabel>
                      <FileUploader
                        value={deskBannerImage ? [deskBannerImage] : []}
                        onValueChange={(newFiles: any) => {
                          setDeskBannerImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'web.web_images.desk_banner_image',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IWisdomConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                  </div>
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
                          name="timer.title"
                          label="Gallery Title English"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
                          name="timer.title"
                          label="Gallery Title Hindi"
                          value={
                            (cData as IPublicationCategory)?.web?.description
                              ?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'web.description.en',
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
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
};

export default Page;
