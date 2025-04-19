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
  addEditMonthlyEvnetConfig,
  fetchMonthlyEventConfig,
  IMonthlyConfig,
  updateMonthlyConfigData
} from '@/redux/slices/events/monthly/monthlyConfigSlice';
import { fetchSingleMonthlyEventList } from '@/redux/slices/events/monthly/monthyEventSlice';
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
    monthlyEventConfigState: { loading, addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.monthlyEventConfig);

  const {
    singleMonthlyEventState: { data }
  } = useAppSelector((state) => state.monthlyEvents);
  const [overviewBackgroundImage, setOverviewBackgroundImage] =
    React.useState<File | null>(null);
  const [faqBottomImage, setFaqBottomImage] = React.useState<File | null>(null);
  const [articleNewsBlogLogoImage, setArticleNewsBlogLogoImage] =
    React.useState<File | null>(null);
  const [socialImpactLogoImage, setSocialImpactLogoImage] =
    React.useState<File | null>(null);
  const [galleryLogoImage, setGalleryLogoImage] = React.useState<File | null>(
    null
  );

  interface contentItem {
    type: string;
    value: File | string;
  }
  const [contentItems, setContentItems] = React.useState<contentItem[]>([
    { type: 'video', value: '' }
  ]);

  useEffect(() => {
    dispatch(fetchMonthlyEventConfig(eventId));
  }, []);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSingleMonthlyEventList(eventId));
      dispatch(updateMonthlyConfigData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  useEffect(() => {
    if (cData as IMonthlyConfig) {
      if (!Array.isArray(cData)) {
        setContentItems(
          cData?.aboutEventMultipleVideoSection?.contentItems || []
        );
      }
    }
  }, [cData]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateMonthlyConfigData({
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

  function formatDateTimeLocal(date: Date) {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
      date.getDate()
    )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
  }

  const handleSubmit = () => {
    try {
      dispatch(addEditMonthlyEvnetConfig(eventId)).then((response: any) => {
        if (!response?.error) {
          setOverviewBackgroundImage(null);
          setFaqBottomImage(null);
          setArticleNewsBlogLogoImage(null);
          setSocialImpactLogoImage(null);
          setGalleryLogoImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  const handleAddContent = () => {
    setContentItems([...contentItems, { type: 'video', value: '' }]);
  };

  const handleRemoveContent = (index: number) => {
    if (contentItems.length > 1) {
      setContentItems(contentItems.filter((_, i) => i !== index));
    }
  };

  const handleContentTypeChange = (index: number, type: string) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = { type, value: '' };
    setContentItems(updatedItems);
    // dispatch(updateMonthlyConfigData({ "aboutEventMultipleVideoSection.content": updatedItems }));
  };

  const handleContentValueChange = (index: number, value: string | File) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = {
      ...updatedItems[index],
      value
    };
    setContentItems(updatedItems);
    dispatch(
      updateMonthlyConfigData({
        '.contentItems': updatedItems
      })
    );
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
            {data?.name} Config Page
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
                  checked={
                    (cData as IMonthlyConfig)?.timerCountdownSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'timerCountdownSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <div className="flex flex-row items-center gap-6">
                    <FormLabel className="text-sm font-normal">
                      Display Button
                    </FormLabel>
                    <Switch
                      className="!m-0"
                      checked={
                        (cData as IMonthlyConfig)?.timerCountdownSection
                          ?.buttonActive
                      }
                      // onCheckedChange={handleToggle}
                      onCheckedChange={(checked: any) =>
                        handleInputChange({
                          target: {
                            type: 'checkbox',
                            name: 'timerCountdownSection.buttonActive',
                            checked
                          }
                        })
                      }
                      aria-label="Toggle Active Status"
                    />
                  </div>

                  <CustomTextField
                    name="timerCountdownSection.dateTime"
                    label="Date & Time"
                    type="datetime-local"
                    value={
                      (cData as IMonthlyConfig)?.timerCountdownSection?.dateTime
                        ? formatDateTimeLocal(
                            new Date(
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.dateTime || ''
                            )
                          )
                        : ''
                    }
                    onChange={handleInputChange}
                  />
                  {(cData as IMonthlyConfig)?.timerCountdownSection
                    ?.buttonActive && (
                    <CustomTextField
                      name="timerCountdownSection.button.buttonLink"
                      label="Button Link"
                      value={
                        (cData as IMonthlyConfig)?.timerCountdownSection?.button
                          ?.buttonLink
                      }
                      onChange={handleInputChange}
                    />
                  )}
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
                        <CustomTextEditor
                          name="timerCountdownSection.title.en"
                          label="Timer Countdown Title English"
                          value={
                            (cData as IMonthlyConfig)?.timerCountdownSection
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'timerCountdownSection.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="timerCountdownSection.shortDescription.en"
                          // control={form.control}
                          label="Timer Short Description English"
                          placeholder="Enter timer short description english"
                          value={
                            (cData as IMonthlyConfig)?.timerCountdownSection
                              ?.shortDescription?.en
                          }
                          onChange={handleInputChange}
                        />
                        {(cData as IMonthlyConfig)?.timerCountdownSection
                          ?.buttonActive && (
                          <CustomTextField
                            name="timerCountdownSection.button.buttonLabel.en"
                            // control={form.control}
                            label="Button Label Title English"
                            placeholder="Enter button label title english"
                            value={
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.button?.buttonLabel?.en
                            }
                            onChange={handleInputChange}
                          />
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <>
                        <CustomTextEditor
                          name="timerCountdownSection.title.hi"
                          label="Timer Countdown Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.timerCountdownSection
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'timerCountdownSection.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="timerCountdownSection.shortDescription.hi"
                          label="Timer Short Description Hindi"
                          placeholder="Enter timer short description hindi"
                          value={
                            (cData as IMonthlyConfig)?.timerCountdownSection
                              ?.shortDescription?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                        {(cData as IMonthlyConfig)?.timerCountdownSection
                          ?.buttonActive && (
                          <CustomTextField
                            name="timerCountdownSection.button.buttonLabel.hi"
                            // control={form.control}
                            label="Button Label Title Hindi"
                            placeholder="Enter button label title hindi"
                            value={
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.button?.buttonLabel?.hi
                            }
                            onChange={handleInputChange}
                          />
                        )}
                      </>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/*  About the Event and Muliple Video Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>ABOUT EVENT AND MULTIPLE VIDEO SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.aboutEventMultipleVideoSection
                      ?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'aboutEventMultipleVideoSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <div className="space-y-3">
                    <CustomTextField
                      name="aboutEventMultipleVideoSection.content.buttonLink"
                      label="Button Link"
                      value={
                        (cData as IMonthlyConfig)
                          ?.aboutEventMultipleVideoSection?.content
                          ?.buttonLink || ''
                      }
                      onChange={handleInputChange}
                    />
                    <label className="font-medium">Content Items</label>
                    {contentItems?.map((item: any, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        {/* Select Type: Video or Image */}
                        <Select
                          value={item.type}
                          onValueChange={(value) =>
                            handleContentTypeChange(index, value)
                          }
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Select Type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="video">Video</SelectItem>
                            <SelectItem value="image">Image</SelectItem>
                          </SelectContent>
                        </Select>

                        {/* Conditional Rendering based on Content Type */}
                        {item.type === 'video' ? (
                          <Input
                            type="text"
                            placeholder="Enter video link"
                            value={
                              typeof item.value === 'string' ? item.value : ''
                            }
                            onChange={(e) =>
                              handleContentValueChange(index, e.target.value)
                            }
                          />
                        ) : (
                          <div className="flex w-full items-center gap-2">
                            <Input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleContentValueChange(
                                  index,
                                  e.target.files?.[0] || ''
                                )
                              }
                            />
                            {item.value && (
                              <img
                                src={
                                  typeof item.value === 'string'
                                    ? item.value // Use existing image URL
                                    : URL.createObjectURL(item.value) // Use new image file
                                }
                                alt="Uploaded"
                                className="h-10 w-16 object-cover"
                              />
                            )}
                          </div>
                        )}

                        {/* Add & Remove Buttons */}
                        <Button
                          type="button"
                          onClick={handleAddContent}
                          className="px-3 text-white hover:bg-green-500"
                        >
                          +
                        </Button>
                        {contentItems.length > 1 && (
                          <Button
                            type="button"
                            onClick={() => handleRemoveContent(index)}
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
                      <div className="space-y-3">
                        <CustomTextEditor
                          name="aboutEventMultipleVideoSection.content.description.en"
                          label="Video Section Content English"
                          value={
                            (cData as IMonthlyConfig)
                              ?.aboutEventMultipleVideoSection?.content
                              ?.description?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'aboutEventMultipleVideoSection.content.description.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          {/* Start Date */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.startDate.en"
                            label="Start Date (English)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.startDate?.en || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* End Date */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.endDate.en"
                            label="End Date (English)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.endDate?.en || ''
                            }
                            onChange={handleInputChange}
                          />

                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.eventTime.en"
                            label="Event Time (English)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.eventTime?.en || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Event Location */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.eventLocation.en"
                            label="Event Location (English)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.eventLocation?.en || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Button Label */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.buttonLabel.en"
                            label="Button Label (English)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.buttonLabel?.en || ''
                            }
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-3">
                        <CustomTextEditor
                          name="aboutEventMultipleVideoSection.content.description.hi"
                          label="Video Section Content Hindi"
                          value={
                            (cData as IMonthlyConfig)
                              ?.aboutEventMultipleVideoSection?.content
                              ?.description?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'aboutEventMultipleVideoSection.content.description.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          {/* Start Date */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.startDate.hi"
                            label="Start Date (Hindi)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.startDate?.hi || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* End Date */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.endDate.hi"
                            label="End Date (Hindi)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.endDate?.hi || ''
                            }
                            onChange={handleInputChange}
                          />

                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.eventTime.hi"
                            label="Event Time (Hindi)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.eventTime?.hi || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Event Location */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.eventLocation.hi"
                            label="Event Location (Hindi)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.eventLocation?.hi || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Button Label */}
                          <CustomTextField
                            name="aboutEventMultipleVideoSection.content.buttonLabel.hi"
                            label="Button Label (Hindi)"
                            value={
                              (cData as IMonthlyConfig)
                                ?.aboutEventMultipleVideoSection?.content
                                ?.buttonLabel?.hi || ''
                            }
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/* Upcoming / Recent Program Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>UPCOMING / RECENT PROGRAM SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.upcomingProgramSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'upcomingProgramSection.active',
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
                          name="upcomingProgramSection.title.en"
                          label="Upcoming / Recent Program Section English Title"
                          value={
                            (cData as IMonthlyConfig)?.upcomingProgramSection
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'upcomingProgramSection.title.en',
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
                          name="upcomingProgramSection.title.hi"
                          label="Upcoming / Recent Program Section English Title"
                          value={
                            (cData as IMonthlyConfig)?.upcomingProgramSection
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'upcomingProgramSection.title.hi',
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
                  checked={(cData as IMonthlyConfig)?.overviewSection?.active}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'overviewSection.active',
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
                      <FormLabel>Overview Background Image</FormLabel>
                      <FileUploader
                        value={
                          overviewBackgroundImage
                            ? [overviewBackgroundImage]
                            : []
                        }
                        onValueChange={(newFiles: any) => {
                          setOverviewBackgroundImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'overviewSection.backgroundImage',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IMonthlyConfig)?.overviewSection
                          ?.backgroundImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IMonthlyConfig)?.overviewSection
                                    ?.backgroundImage
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                    <CustomDropdown
                      // control={form.control}
                      label="Text Alignment"
                      name="overviewSection.textAlignment"
                      placeholder="Select the Text Alignment"
                      value={
                        (cData as IMonthlyConfig)?.overviewSection
                          ?.textAlignment || ''
                      }
                      defaultValue={
                        (cData as IMonthlyConfig)?.overviewSection
                          ?.textAlignment || ''
                      }
                      data={textAlignment}
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'overviewSection.textAlignment',
                            value: value.value
                          }
                        })
                      }
                    />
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
                          name="overviewSection.content.title.en"
                          label="Overview Title English"
                          value={
                            (cData as IMonthlyConfig)?.overviewSection?.content
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overviewSection.content.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="overviewSection.content.description.en"
                          label="Overview Description English"
                          value={
                            (cData as IMonthlyConfig)?.overviewSection?.content
                              ?.description?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overviewSection.content.description.en',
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
                          name="overviewSection.content.title.hi"
                          label="Overview Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.overviewSection?.content
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overviewSection.content.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextEditor
                          name="overviewSection.content.description.hi"
                          label="Overview Description Hindi"
                          value={
                            (cData as IMonthlyConfig)?.overviewSection?.content
                              ?.description?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'overviewSection.content.description.hi',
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

            {/* Details Common Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>DETAIL COMMON SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.commonDetailSection?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'commonDetailSection.active',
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
                          name="commonDetailSection.description.en"
                          label="Common Detail Section English"
                          value={
                            (cData as IMonthlyConfig)?.commonDetailSection
                              ?.description?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'commonDetailSection.description.en',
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
                          name="commonDetailSection.description.hi"
                          label="Common Detail Section Hindi"
                          value={
                            (cData as IMonthlyConfig)?.commonDetailSection
                              ?.description?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'commonDetailSection.description.hi',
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

            {/* Main Video Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>MAIN VIDEO SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IMonthlyConfig)?.mainVideoSection?.active}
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
                <form className="space-y-8">
                  <CustomTextField
                    name="mainVideoSection.videoLink"
                    label="Video Link"
                    value={
                      (cData as IMonthlyConfig)?.mainVideoSection?.videoLink ||
                      ''
                    }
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
                  checked={
                    (cData as IMonthlyConfig)?.eventCalendarSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'eventCalendarSection.active',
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
                          name="eventCalendarSection.title.en"
                          label="Calendar Title English"
                          value={
                            (cData as IMonthlyConfig)?.eventCalendarSection
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'eventCalendarSection.title.en',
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
                          name="eventCalendarSection.title.hi"
                          label="Calendar Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.eventCalendarSection
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'eventCalendarSection.title.hi',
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

            {/* Upcoming Events Section */}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>UPCOMING EVENTS SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.upcomingEventSection?.active
                  }
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'upcomingEventSection.active',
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
                          name="upcomingEventSection.title.en"
                          label="Upcoming Title English"
                          value={
                            (cData as IMonthlyConfig)?.upcomingEventSection
                              ?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'upcomingEventSection.title.en',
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
                          name="upcomingEventSection.title.hi"
                          label="Upcoming Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.upcomingEventSection
                              ?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'upcomingEventSection.title.hi',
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

            {/*  FAQ's Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>FREQUENTLY ASKED QUESTION SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={(cData as IMonthlyConfig)?.faqSection?.active}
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
                  <div className="space-y-2  pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>FAQ Title Bottom Border Image</FormLabel>
                      <FileUploader
                        value={faqBottomImage ? [faqBottomImage] : []}
                        onValueChange={(newFiles: any) => {
                          setFaqBottomImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'faqSection.bottomImage',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IMonthlyConfig)?.faqSection
                          ?.bottomImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IMonthlyConfig)?.faqSection
                                    ?.bottomImage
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
                          name="faqSection.title.en"
                          label="FAQ's Title English"
                          value={
                            (cData as IMonthlyConfig)?.faqSection?.title?.en ||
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
                            (cData as IMonthlyConfig)?.faqSection?.title?.hi ||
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

            {/*  Testimonial Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>TESTIMONIAL SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.testimonialSection?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'testimonialSection.active',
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
                          name="testimonialSection.content.title.en"
                          label="Testimonial Title English"
                          value={
                            (cData as IMonthlyConfig)?.testimonialSection
                              ?.content?.title?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'testimonialSection.content.title.en',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="testimonialSection.content.description.en"
                          label="Testimonial Description English"
                          value={
                            (cData as IMonthlyConfig)?.testimonialSection
                              ?.content?.description?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextEditor
                          name="testimonialSection.content.title.hi"
                          label="Testimonial Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.testimonialSection
                              ?.content?.title?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'testimonialSection.content.title.hi',
                                value: value,
                                type: 'text'
                              }
                            })
                          }
                        />
                        <CustomTextField
                          name="testimonialSection.content.description.hi"
                          label="Testimonial Description Hindi"
                          value={
                            (cData as IMonthlyConfig)?.testimonialSection
                              ?.content?.description?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/* Articles, News & Blog Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>ARTICLES, NEWS & BLOG SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.articleNewsBlogSection?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'articleNewsBlogSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <div className="space-y-2 p-6 pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Article, News & Blog Section Logo Icon Image
                      </FormLabel>
                      <FileUploader
                        value={
                          articleNewsBlogLogoImage
                            ? [articleNewsBlogLogoImage]
                            : []
                        }
                        onValueChange={(newFiles: any) => {
                          setArticleNewsBlogLogoImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'articleNewsBlogSection.logoImage',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IMonthlyConfig)
                          ?.articleNewsBlogSection?.logoImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IMonthlyConfig)
                                    ?.articleNewsBlogSection?.logoImage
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
                          name="articleNewsBlogSection.content.textAlignWithLogo.en"
                          label="Title Align with Logo Image English"
                          value={
                            (cData as IMonthlyConfig)?.articleNewsBlogSection
                              ?.content?.textAlignWithLogo?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="articleNewsBlogSection.content.title.en"
                          label="Articles, News & Blog Section Title English"
                          value={
                            (cData as IMonthlyConfig)?.articleNewsBlogSection
                              ?.content?.title?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextField
                          name="articleNewsBlogSection.content.textAlignWithLogo.hi"
                          label="Title Align with Logo Image Hindi"
                          value={
                            (cData as IMonthlyConfig)?.articleNewsBlogSection
                              ?.content?.textAlignWithLogo?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="articleNewsBlogSection.content.title.hi"
                          label="Articles, News & Blog Section Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.articleNewsBlogSection
                              ?.content?.title?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </form>
              </CardContent>
            </Card>

            {/* Social Impact Section*/}
            <Card className="mx-auto mb-16 w-full">
              <CardHeader className="flex flex-row items-center justify-center gap-10">
                <CardTitle>SOCIAL IMPACT SECTION</CardTitle>
                <Switch
                  className="!m-0"
                  checked={
                    (cData as IMonthlyConfig)?.socialImpactSection?.active
                  }
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'socialImpactSection.active',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </CardHeader>
              <CardContent>
                <form className="space-y-8">
                  <div className="space-y-2 p-6 pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>
                        Social Impact Section Logo Icon Image
                      </FormLabel>
                      <FileUploader
                        value={
                          socialImpactLogoImage ? [socialImpactLogoImage] : []
                        }
                        onValueChange={(newFiles: any) => {
                          setSocialImpactLogoImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'socialImpactSection.logoImage',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />
                      <>
                        {typeof (cData as IMonthlyConfig)?.socialImpactSection
                          ?.logoImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IMonthlyConfig)?.socialImpactSection
                                    ?.logoImage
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
                          name="socialImpactSection.content.textAlignWithLogo.en"
                          label="Title Align with Logo Image English"
                          value={
                            (cData as IMonthlyConfig)?.socialImpactSection
                              ?.content?.textAlignWithLogo?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="socialImpactSection.content.title.en"
                          label="Social Impact Section Title English"
                          value={
                            (cData as IMonthlyConfig)?.socialImpactSection
                              ?.content?.title?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    <TabsContent value="hindi">
                      <div className="space-y-2">
                        <CustomTextField
                          name="socialImpactSection.content.textAlignWithLogo.hi"
                          label="Title Align with Logo Image Hindi"
                          value={
                            (cData as IMonthlyConfig)?.socialImpactSection
                              ?.content?.textAlignWithLogo?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                        <CustomTextField
                          name="socialImpactSection.content.title.hi"
                          label="Social Impact Section Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.socialImpactSection
                              ?.content?.title?.hi || ''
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
                  checked={(cData as IMonthlyConfig)?.gallerySection?.active}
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
                  <div className="space-y-2  pt-0 ">
                    <FormItem className="space-y-3">
                      <FormLabel>Gallery Section Logo Image</FormLabel>
                      <FileUploader
                        value={galleryLogoImage ? [galleryLogoImage] : []}
                        onValueChange={(newFiles: any) => {
                          setGalleryLogoImage(newFiles[0] || null);
                          handleInputChange({
                            target: {
                              name: 'gallerySection.logoImage',
                              type: 'file',
                              files: newFiles
                            }
                          });
                        }}
                        accept={{ 'image/*': [] }}
                        maxSize={1024 * 1024 * 2}
                      />{' '}
                      <>
                        {typeof (cData as IMonthlyConfig)?.gallerySection
                          ?.logoImage === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IMonthlyConfig)?.gallerySection
                                    ?.logoImage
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
                          name="gallerySection.content.textAlignWithLogo.en"
                          label="Gallery Title English"
                          value={
                            (cData as IMonthlyConfig)?.gallerySection?.content
                              ?.textAlignWithLogo?.en || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'gallerySection.content.textAlignWithLogo.en',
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
                          name="gallerySection.content.textAlignWithLogo.en"
                          label="Gallery Title Hindi"
                          value={
                            (cData as IMonthlyConfig)?.gallerySection?.content
                              ?.textAlignWithLogo?.hi || ''
                          }
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'gallerySection.content.textAlignWithLogo.hi',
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
