'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import PageContainer from '@/components/layout/page-container';
import design1 from '../utils/design 1.png';
import design2 from '../utils/design 2.png';
import design3 from '../utils/design 3.png';
import design4 from '../utils/design4.png';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';
import { IMonthlyConfig } from '@/redux/slices/events/monthly/monthlyConfigSlice';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomRadioSelector from '@/utils/CustomRadioSelector';
// import { IEventGallery } from '@/redux/slices/events/utils/gallerySlice';
import {
  IAnnuallySection,
  updateAnnuallySectionData
} from '@/redux/slices/events/annually/utils/sectionEventSlice';
import CustomDropdown from '@/utils/CustomDropdown';
import { IWisdom } from '@/redux/slices/wisdomSlice';

type DesignOption = {
  id: string;
  src: any;
};

const designOptions: DesignOption[] = [
  { id: 'design1', src: design1 },
  { id: 'design2', src: design2 },
  { id: 'design3', src: design3 },
  { id: 'design4', src: design4 }
];

const defaultDesignState = {
  design1: true,
  design2: false,
  design3: false,
  design4: false
};

const ListForm = () => {
  const [designState, setDesignState] = useState<{ [key: string]: boolean }>(
    defaultDesignState
  );
  const dispatch = useAppDispatch();
  const [showForm, setShowForm] = useState(true);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [galleryImage, setGalleryImage] = useState<File | null>(null);
  const {
    singleAnnuallySection: { data: cData }
  } = useAppSelector((state) => state.annuallySections);
  const [overviewBackgroundImage, setOverviewBackgroundImage] =
    useState<File | null>(null);
  const [overviewList, setOverviewList] = useState([
    {
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  console.log('The Design State Value is:', designState);
  const {
    singleGalleryEventState: {
      loading: singleGalleryEventLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.galleryEvents);

  const form = useForm([]);

  const handleDesignSelect = (id: string) => {
    const updatedState = Object.fromEntries(
      Object.keys(designState).map((key) => [key, key === id])
    );
    setDesignState(updatedState);
    setShowForm(true);
  };
  const selectedDesign = Object.keys(designState).find(
    (key) => designState[key]
  );

  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    // dispatch(updateGalleryEventListData({ [name]: value }));
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateAnnuallySectionData({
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

  console.log('The cData value is:', cData);
  const handleSubmit = () => {
    try {
      console.log('The Handle Submit Button is Called');
      // dispatch(addEditMonthlyEvnetConfig(eventId)).then((response: any) => {
      //   if (!response?.error) {
      //     setOverviewBackgroundImage(null);
      //     setFaqBottomImage(null);
      //     setArticleNewsBlogLogoImage(null);
      //     setSocialImpactLogoImage(null);
      //     setGalleryLogoImage(null);
      //     toast.success(response?.payload?.message);
      //   } else {
      //     toast.error(response.payload);
      //   }
      // });
    } catch (error: any) {
      toast.error('Something Went Wrong');
    }
  };

  const addOverviewItem = () => {
    setOverviewList([
      ...overviewList,
      { title: { en: '', hi: '' }, description: { en: '', hi: '' } }
    ]);
  };

  const removeOverviewItem = (index: number) => {
    const updated = [...overviewList];
    updated.splice(index, 1);
    setOverviewList(updated);
  };

  const handleOverviewChange = (
    index: number,
    field: 'title' | 'description',
    lang: 'en' | 'hi',
    value: string
  ) => {
    const updated = [...overviewList];
    updated[index][field][lang] = value;
    setOverviewList(updated);
  };

  const [items, setItems] = useState([
    {
      logoImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const handleItemsInputChange = (
    index: number,
    lang: string,
    field: 'title' | 'description',
    value: string
  ) => {
    const updatedItems = [...items];
    updatedItems[index][field][lang] = value;
    setItems(updatedItems);
  };

  const handleFileChange = (index: number, file: File) => {
    const updatedItems = [...items];
    updatedItems[index].logoImage = file;
    setItems(updatedItems);
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        logoImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      }
    ]);
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  console.log('The Overveiw List value is:', overviewList);

  return (
    <PageContainer>
      <div className="container mx-auto px-4 py-8">
        <Card className="mx-auto mb-16 w-full">
          <CardHeader>
            <CardTitle className="text-left text-2xl font-bold">
              SECTION PAGE
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <h3 className="mb-4 text-lg font-medium">
                Select a Design Template:
              </h3>
              <RadioGroup
                value={selectedDesign}
                onValueChange={handleDesignSelect}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4"
              >
                {designOptions.map((design) => (
                  <div key={design.id} className="flex flex-col items-center">
                    <div
                      className={`relative aspect-video w-full cursor-pointer overflow-hidden rounded-md border-2 ${
                        designState[design.id]
                          ? 'border-primary'
                          : 'border-gray-200'
                      }`}
                      onClick={() => handleDesignSelect(design.id)}
                    >
                      <img
                        src={design?.src?.src}
                        alt={`Design ${design.id}`}
                        className="h-full w-full object-cover"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewImage(design?.src?.src);
                        }}
                      />
                    </div>
                    <div className="my-5 flex items-center gap-2">
                      <RadioGroupItem value={design.id} id={design.id} />
                      <label htmlFor={design.id} className="cursor-pointer">
                        Design {design.id.replace('design', '')}
                      </label>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {showForm && (
              <Form {...form}>
                <>
                  {designState?.design1 && (
                    <>
                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <CustomTextField
                              name="design1.backgroundSection.value"
                              label="Background Color"
                              type="color"
                              value={
                                (cData as IAnnuallySection)?.design1
                                  ?.backgroundSection?.value || ''
                              }
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="design1.backgroundSection.sequence"
                              label="Sequence"
                              type="number"
                              value={
                                (cData as IAnnuallySection)?.design1
                                  ?.backgroundSection?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="scrollId"
                              label="Scroll CSS ID"
                              value=""
                              type="text"
                              onChange={handleInputChange}
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Heading Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>HEADING SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.active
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
                            <FormItem className="space-y-3">
                              <FormLabel>Left Heading Image</FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
                                  handleInputChange({
                                    target: {
                                      name: 'design1.headerSection.leftImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />
                              <FormLabel className="pt-4">
                                Right Heading Image
                              </FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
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
                                {typeof (cData as IMonthlyConfig)
                                  ?.overviewSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IMonthlyConfig)
                                            ?.overviewSection?.backgroundImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <Tabs
                              defaultValue="english"
                              className="mt-4 w-full"
                            >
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
                                    label="Title English"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.en || ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'timerCountdownSection.title.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.en"
                                    // control={form.control}
                                    label="Short Description English"
                                    placeholder="Enter short description english"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.en
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </TabsContent>

                              <TabsContent value="hindi">
                                <div className="space-y-3">
                                  <CustomTextEditor
                                    name="timerCountdownSection.title.hi"
                                    label="Title Hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.hi || ''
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
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.hi"
                                    label="Short Description Hindi"
                                    placeholder="Enter Short description hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  {(cData as IMonthlyConfig)
                                    ?.timerCountdownSection?.buttonActive && (
                                    <CustomTextField
                                      name="timerCountdownSection.button.buttonLabel.hi"
                                      // control={form.control}
                                      label="Button Label Title Hindi"
                                      placeholder="Enter button label title hindi"
                                      value={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.button
                                          ?.buttonLabel?.hi
                                      }
                                      onChange={handleInputChange}
                                    />
                                  )}
                                </div>
                              </TabsContent>
                            </Tabs>
                          </form>
                        </CardContent>
                      </Card>

                      {/* Featured Image Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>FEATURED IMAGE SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <FormItem className="space-y-3">
                              <FormLabel>Featured Image</FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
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
                                {typeof (cData as IMonthlyConfig)
                                  ?.overviewSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IMonthlyConfig)
                                            ?.overviewSection?.backgroundImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <CustomDropdown
                              // control={form.control}
                              label="Image Alignment"
                              name="content_type"
                              required={true}
                              placeholder="Select Content Type"
                              value={(wData as IWisdom)?.content_type}
                              defaultValue={
                                (wData as IWisdom)?.content_type || ''
                              }
                              data={[
                                { _id: 'left', name: 'Left' },
                                { _id: 'right', name: 'right' }
                              ]}
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'featuredImageSection.imageAlignment',
                                    value: value.value
                                  }
                                })
                              }
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/*  Page Details Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            {overviewList?.map((item, index) => (
                              <div
                                key={index}
                                className="rounded-md border p-4"
                              >
                                <Tabs defaultValue="english" className="w-full">
                                  {/* Tabs Header */}
                                  <TabsList className="mb-4 flex w-full space-x-2 p-0">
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

                                  {/* English Inputs */}
                                  <TabsContent value="english">
                                    <CustomTextField
                                      name="detailTitleEnglish"
                                      label="Detail Title (English)"
                                      placeholder="Enter title in English"
                                      value={item.title.en}
                                      onChange={(e) =>
                                        handleOverviewChange(
                                          index,
                                          'title',
                                          'en',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      name="detailDescription"
                                      className=""
                                      label="Detail Description (English)"
                                      value={item.description.en}
                                      onChange={(value) =>
                                        handleOverviewChange(
                                          index,
                                          'description',
                                          'en',
                                          value
                                        )
                                      }
                                    />
                                  </TabsContent>

                                  {/* Hindi Inputs */}
                                  <TabsContent value="hindi">
                                    <CustomTextField
                                      name="detailTitleHindi"
                                      label="Detail Title (Hindi)"
                                      placeholder="Enter title in Hindi"
                                      value={item.title.hi}
                                      onChange={(e) =>
                                        handleOverviewChange(
                                          index,
                                          'title',
                                          'hi',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Detail Description (Hindi)"
                                      value={item.description.hi}
                                      onChange={(value) =>
                                        handleOverviewChange(
                                          index,
                                          'description',
                                          'hi',
                                          value
                                        )
                                      }
                                    />
                                  </TabsContent>

                                  <div className="itmes-center mt-5 flex gap-10">
                                    <FormLabel className="mb-5 text-sm font-normal">
                                      Display Button
                                    </FormLabel>
                                    <Switch
                                      className="!m-0"
                                      checked={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.buttonActive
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
                                  {1 == 1 && (
                                    <>
                                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        {/* Button Link */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.startDate.en"
                                          label="Button Link"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.startDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />

                                        {/* Button Alignment */}
                                        <CustomDropdown
                                          label="Button Alignment"
                                          name="content_type"
                                          required={true}
                                          placeholder="Select Button Alignment Type"
                                          value={
                                            (wData as IWisdom)?.content_type
                                          }
                                          defaultValue={
                                            (wData as IWisdom)?.content_type ||
                                            ''
                                          }
                                          data={[
                                            { _id: 'left', name: 'Left' },
                                            { _id: 'right', name: 'Right' },
                                            { _id: 'center', name: 'Center' }
                                          ]}
                                          onChange={(value) =>
                                            handleInputChange({
                                              target: {
                                                name: 'featuredImageSection.imageAlignment',
                                                value: value.value
                                              }
                                            })
                                          }
                                        />
                                        {/* Button Label Color */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.endDate.en"
                                          label="Button Label Color"
                                          type="color"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.endDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />

                                        {/* Button Background Color */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.endDate.en"
                                          label="Button Background Color"
                                          type="color"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.endDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />
                                      </div>

                                      <FormItem className="space-y-3">
                                        <FormLabel>Button Logo Image</FormLabel>
                                        <FileUploader
                                          value={
                                            overviewBackgroundImage
                                              ? [overviewBackgroundImage]
                                              : []
                                          }
                                          onValueChange={(newFiles: any) => {
                                            setOverviewBackgroundImage(
                                              newFiles[0] || null
                                            );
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
                                          {typeof (cData as IMonthlyConfig)
                                            ?.overviewSection
                                            ?.backgroundImage === 'string' && (
                                            <>
                                              <div className="max-h-48 space-y-4">
                                                <FileViewCard
                                                  existingImageURL={
                                                    (cData as IMonthlyConfig)
                                                      ?.overviewSection
                                                      ?.backgroundImage
                                                  }
                                                />
                                              </div>
                                            </>
                                          )}
                                        </>
                                      </FormItem>
                                      <Tabs
                                        defaultValue="english"
                                        className="mt-4 w-full"
                                      >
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
                                              name="timerCountdownSection.title.en"
                                              label="Button Label English"
                                              value={
                                                (cData as IMonthlyConfig)
                                                  ?.timerCountdownSection?.title
                                                  ?.en || ''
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
                                          </div>
                                        </TabsContent>

                                        <TabsContent value="hindi">
                                          <>
                                            <CustomTextField
                                              name="timerCountdownSection.title.hi"
                                              label="Button Label Hindi"
                                              value={
                                                (cData as IMonthlyConfig)
                                                  ?.timerCountdownSection?.title
                                                  ?.hi || ''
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
                                          </>
                                        </TabsContent>
                                      </Tabs>
                                    </>
                                  )}
                                </Tabs>

                                {/* Add / Remove Buttons
                                <div className="mt-4 flex gap-2">
                                  <Button
                                    type="button"
                                    onClick={addOverviewItem}
                                    className="px-3 text-white hover:bg-green-500"
                                  >
                                    +
                                  </Button>
                                  {overviewList.length > 1 && (
                                    <Button
                                      type="button"
                                      onClick={() => removeOverviewItem(index)}
                                      className="bg-gray-400 px-3 text-white hover:bg-red-500"
                                    >
                                      -
                                    </Button>
                                  )}
                                </div> */}
                              </div>
                            ))}
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {designState?.design2 && (
                    <>
                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <FormItem className="space-y-3">
                              <CustomTextField
                                className="pb-3"
                                name="sequence"
                                label="Sequence"
                                type="number"
                                value={(wData as IEventGallery)?.value || ''}
                                onChange={handleInputChange}
                              />
                              <FormLabel>Background Image</FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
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
                                {typeof (cData as IMonthlyConfig)
                                  ?.overviewSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IMonthlyConfig)
                                            ?.overviewSection?.backgroundImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                          </form>
                        </CardContent>
                      </Card>
                      {/* Detail Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.active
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
                          <CustomDropdown
                            // control={form.control}
                            label="Detail Alignment"
                            name="content_type"
                            required={true}
                            placeholder="Select Content Type"
                            value={(wData as IWisdom)?.content_type}
                            defaultValue={
                              (wData as IWisdom)?.content_type || ''
                            }
                            data={[
                              { _id: 'left', name: 'Left' },
                              { _id: 'right', name: 'Right' },
                              { _id: 'bottom', name: 'Bottom' },
                              { _id: 'top', name: 'Top' }
                            ]}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'featuredImageSection.imageAlignment',
                                  value: value.value
                                }
                              })
                            }
                          />
                          <form className="space-y-8">
                            <Tabs
                              defaultValue="english"
                              className="mt-4 w-full"
                            >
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
                                    label="Title English"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.en || ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'timerCountdownSection.title.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.en"
                                    // control={form.control}
                                    label="Short Description English"
                                    placeholder="Enter short description english"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.en
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </TabsContent>

                              <TabsContent value="hindi">
                                <div className="space-y-3">
                                  <CustomTextEditor
                                    name="timerCountdownSection.title.hi"
                                    label="Title Hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.hi || ''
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
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.hi"
                                    label="Short Description Hindi"
                                    placeholder="Enter short description hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  {(cData as IMonthlyConfig)
                                    ?.timerCountdownSection?.buttonActive && (
                                    <CustomTextEditor
                                      name="timerCountdownSection.button.buttonLabel.hi"
                                      // control={form.control}
                                      label="Button Label Title Hindi"
                                      placeholder="Enter button label title hindi"
                                      value={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.button
                                          ?.buttonLabel?.hi
                                      }
                                      onChange={handleInputChange}
                                    />
                                  )}
                                </div>
                              </TabsContent>

                              <FormItem className="space-y-3">
                                <FormLabel>Button Logo Image</FormLabel>
                                <FileUploader
                                  value={
                                    overviewBackgroundImage
                                      ? [overviewBackgroundImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setOverviewBackgroundImage(
                                      newFiles[0] || null
                                    );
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
                                  {typeof (cData as IMonthlyConfig)
                                    ?.overviewSection?.backgroundImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IMonthlyConfig)
                                              ?.overviewSection?.backgroundImage
                                          }
                                        />
                                      </div>
                                    </>
                                  )}
                                </>
                              </FormItem>
                              <Tabs
                                defaultValue="english"
                                className="mt-4 w-full"
                              >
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
                                      name="timerCountdownSection.title.en"
                                      label="Button Label English"
                                      value={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.title?.en ||
                                        ''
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
                                  </div>
                                </TabsContent>

                                <TabsContent value="hindi">
                                  <>
                                    <CustomTextField
                                      name="timerCountdownSection.title.hi"
                                      label="Button Label Hindi"
                                      value={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.title?.hi ||
                                        ''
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
                                  </>
                                </TabsContent>
                              </Tabs>
                            </Tabs>
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {designState?.design3 && (
                    <>
                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <FormItem className="space-y-3">
                              <CustomTextField
                                className="pb-3"
                                name="sequence"
                                label="Sequence"
                                type="number"
                                value={(wData as IEventGallery)?.value || ''}
                                onChange={handleInputChange}
                              />
                              <FormLabel>Background Image</FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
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
                                {typeof (cData as IMonthlyConfig)
                                  ?.overviewSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IMonthlyConfig)
                                            ?.overviewSection?.backgroundImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                          </form>
                        </CardContent>
                      </Card>
                      {/* Detail Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IMonthlyConfig)?.timerCountdownSection
                                ?.active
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
                          <CustomDropdown
                            label="Title Alignment"
                            name="content_type"
                            required={true}
                            placeholder="Select Content Type"
                            value={(wData as IWisdom)?.content_type}
                            defaultValue={
                              (wData as IWisdom)?.content_type || ''
                            }
                            data={[
                              { _id: 'left', name: 'Left' },
                              { _id: 'right', name: 'Right' }
                            ]}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'featuredImageSection.imageAlignment',
                                  value: value.value
                                }
                              })
                            }
                          />

                          <form className="space-y-8">
                            <Tabs
                              defaultValue="english"
                              className="mt-4 w-full"
                            >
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
                                    label="Title English"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.en || ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'timerCountdownSection.title.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.en"
                                    // control={form.control}
                                    label="Short Description English"
                                    placeholder="Enter short description english"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.en
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </TabsContent>

                              <TabsContent value="hindi">
                                <div className="space-y-3">
                                  <CustomTextEditor
                                    name="timerCountdownSection.title.hi"
                                    label="Title Hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection?.title?.hi || ''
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
                                  <CustomTextEditor
                                    name="timerCountdownSection.shortDescription.hi"
                                    label="Short Description Hindi"
                                    placeholder="Enter short description hindi"
                                    value={
                                      (cData as IMonthlyConfig)
                                        ?.timerCountdownSection
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  {(cData as IMonthlyConfig)
                                    ?.timerCountdownSection?.buttonActive && (
                                    <CustomTextEditor
                                      name="timerCountdownSection.button.buttonLabel.hi"
                                      // control={form.control}
                                      label="Button Label Title Hindi"
                                      placeholder="Enter button label title hindi"
                                      value={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.button
                                          ?.buttonLabel?.hi
                                      }
                                      onChange={handleInputChange}
                                    />
                                  )}
                                </div>
                              </TabsContent>
                            </Tabs>
                          </form>
                        </CardContent>
                      </Card>
                      {/* Extra Details List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>LOGO SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            {/* // Map through items for each logo entry */}
                            {items?.map((item, index) => (
                              <div
                                key={index}
                                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
                              >
                                {/* Remove Button - Now completely outside the tabs structure */}
                                {items.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => removeItem(index)}
                                    className="absolute right-2 top-2 z-10"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}

                                {/* Everything below is re-structured to ensure tabs don't affect the delete button */}
                                <div className="mt-8">
                                  <Tabs
                                    defaultValue="english"
                                    className="w-full"
                                  >
                                    {/* Tabs Header */}
                                    <TabsList className="mb-4 flex w-full space-x-2 p-0">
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

                                    {/* English Inputs */}
                                    <TabsContent value="english">
                                      <div className="pb-4">
                                        <CustomTextField
                                          name={`items[${index}].title.en`}
                                          label="Logo Title (English)"
                                          placeholder="Enter title in English"
                                          value={item.title?.en || ''}
                                          onChange={(e) =>
                                            handleItemChange(
                                              index,
                                              'title.en',
                                              e.target.value
                                            )
                                          }
                                        />
                                      </div>
                                    </TabsContent>

                                    {/* Hindi Inputs */}
                                    <TabsContent value="hindi">
                                      <div className="pb-4">
                                        <CustomTextField
                                          name={`items[${index}].title.hi`}
                                          label="Logo Title (Hindi)"
                                          placeholder="Enter title in Hindi"
                                          value={item.title?.hi || ''}
                                          onChange={(e) =>
                                            handleItemChange(
                                              index,
                                              'title.hi',
                                              e.target.value
                                            )
                                          }
                                        />
                                      </div>
                                    </TabsContent>
                                  </Tabs>
                                </div>

                                {/* File Upload for Logo Image */}
                                <FormItem className="mt-4 space-y-3">
                                  <FormLabel>Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      item.logoImage ? [item.logoImage] : []
                                    }
                                    onValueChange={(newFiles) => {
                                      const updatedItems = [...items];
                                      updatedItems[index] = {
                                        ...updatedItems[index],
                                        logoImage: newFiles[0] || null
                                      };
                                      setItems(updatedItems);
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />
                                  {typeof item.logoImage === 'string' && (
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={item.logoImage}
                                      />
                                    </div>
                                  )}
                                </FormItem>
                              </div>
                            ))}

                            {/* Add Button */}
                            <div className="flex justify-center">
                              <Button
                                type="button"
                                onClick={() => addItem()}
                                variant="outline"
                                className="flex items-center gap-2"
                              >
                                <Plus className="h-4 w-4" />
                                Add Logo Item
                              </Button>
                            </div>
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {designState?.design4 && (
                    <>
                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                          {/* <Switch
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
                          /> */}
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <CustomTextField
                              name="value"
                              label="Background Color"
                              type="color"
                              value={(wData as IEventGallery)?.value || ''}
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="sequence"
                              label="Sequence"
                              type="number"
                              value={(wData as IEventGallery)?.value || ''}
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="scrollId"
                              label="Scroll CSS ID"
                              value=""
                              type="text"
                              onChange={handleInputChange}
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Featured Image Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>FEATURED IMAGE SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <FormItem className="space-y-3">
                              <FormLabel>Featured Image</FormLabel>
                              <FileUploader
                                value={
                                  overviewBackgroundImage
                                    ? [overviewBackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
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
                                {typeof (cData as IMonthlyConfig)
                                  ?.overviewSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IMonthlyConfig)
                                            ?.overviewSection?.backgroundImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <CustomDropdown
                              // control={form.control}
                              label="Image Alignment"
                              name="content_type"
                              required={true}
                              placeholder="Select Content Type"
                              value={(wData as IWisdom)?.content_type}
                              defaultValue={
                                (wData as IWisdom)?.content_type || ''
                              }
                              data={[
                                { _id: 'left', name: 'Left' },
                                { _id: 'right', name: 'right' }
                              ]}
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'featuredImageSection.imageAlignment',
                                    value: value.value
                                  }
                                })
                              }
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/*  Page Details Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            {overviewList?.map((item, index) => (
                              <div
                                key={index}
                                className="rounded-md border p-4"
                              >
                                <Tabs defaultValue="english" className="w-full">
                                  {/* Tabs Header */}
                                  <TabsList className="mb-4 flex w-full space-x-2 p-0">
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

                                  {/* English Inputs */}
                                  <TabsContent value="english">
                                    <CustomTextField
                                      name="detailTitleEnglish"
                                      label="Detail Title (English)"
                                      placeholder="Enter title in English"
                                      value={item.title.en}
                                      onChange={(e) =>
                                        handleOverviewChange(
                                          index,
                                          'title',
                                          'en',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <div className="pt-4">
                                      <CustomTextEditor
                                        name="detailDescription"
                                        className=""
                                        label="Detail Description (English)"
                                        value={item.description.en}
                                        onChange={(value) =>
                                          handleOverviewChange(
                                            index,
                                            'description',
                                            'en',
                                            value
                                          )
                                        }
                                      />
                                    </div>
                                  </TabsContent>

                                  {/* Hindi Inputs */}
                                  <TabsContent value="hindi">
                                    <CustomTextField
                                      name="detailTitleHindi"
                                      label="Detail Title (Hindi)"
                                      placeholder="Enter title in Hindi"
                                      value={item.title.hi}
                                      onChange={(e) =>
                                        handleOverviewChange(
                                          index,
                                          'title',
                                          'hi',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Detail Description (Hindi)"
                                      value={item.description.hi}
                                      onChange={(value) =>
                                        handleOverviewChange(
                                          index,
                                          'description',
                                          'hi',
                                          value
                                        )
                                      }
                                    />
                                  </TabsContent>

                                  <div className="itmes-center mt-5 flex gap-10">
                                    <FormLabel className="mb-5 text-sm font-normal">
                                      Display Button
                                    </FormLabel>
                                    <Switch
                                      className="!m-0"
                                      checked={
                                        (cData as IMonthlyConfig)
                                          ?.timerCountdownSection?.buttonActive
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
                                  {1 == 1 && (
                                    <>
                                      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                        {/* Button Link */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.startDate.en"
                                          label="Button Link"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.startDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />

                                        {/* Button Alignment */}
                                        <CustomDropdown
                                          label="Button Alignment"
                                          name="content_type"
                                          required={true}
                                          placeholder="Select Button Alignment Type"
                                          value={
                                            (wData as IWisdom)?.content_type
                                          }
                                          defaultValue={
                                            (wData as IWisdom)?.content_type ||
                                            ''
                                          }
                                          data={[
                                            { _id: 'left', name: 'Left' },
                                            { _id: 'right', name: 'Right' },
                                            { _id: 'center', name: 'Center' }
                                          ]}
                                          onChange={(value) =>
                                            handleInputChange({
                                              target: {
                                                name: 'featuredImageSection.imageAlignment',
                                                value: value.value
                                              }
                                            })
                                          }
                                        />
                                        {/* Button Label Color */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.endDate.en"
                                          label="Button Label Color"
                                          type="color"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.endDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />

                                        {/* Button Background Color */}
                                        <CustomTextField
                                          name="aboutEventMultipleVideoSection.content.endDate.en"
                                          label="Button Background Color"
                                          type="color"
                                          value={
                                            (cData as IMonthlyConfig)
                                              ?.aboutEventMultipleVideoSection
                                              ?.content?.endDate?.en || ''
                                          }
                                          onChange={handleInputChange}
                                        />
                                      </div>

                                      <FormItem className="space-y-3">
                                        <FormLabel>Button Logo Image</FormLabel>
                                        <FileUploader
                                          value={
                                            overviewBackgroundImage
                                              ? [overviewBackgroundImage]
                                              : []
                                          }
                                          onValueChange={(newFiles: any) => {
                                            setOverviewBackgroundImage(
                                              newFiles[0] || null
                                            );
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
                                          {typeof (cData as IMonthlyConfig)
                                            ?.overviewSection
                                            ?.backgroundImage === 'string' && (
                                            <>
                                              <div className="max-h-48 space-y-4">
                                                <FileViewCard
                                                  existingImageURL={
                                                    (cData as IMonthlyConfig)
                                                      ?.overviewSection
                                                      ?.backgroundImage
                                                  }
                                                />
                                              </div>
                                            </>
                                          )}
                                        </>
                                      </FormItem>
                                      <Tabs
                                        defaultValue="english"
                                        className="mt-4 w-full"
                                      >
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
                                              name="timerCountdownSection.title.en"
                                              label="Button Label English"
                                              value={
                                                (cData as IMonthlyConfig)
                                                  ?.timerCountdownSection?.title
                                                  ?.en || ''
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
                                          </div>
                                        </TabsContent>

                                        <TabsContent value="hindi">
                                          <>
                                            <CustomTextField
                                              name="timerCountdownSection.title.hi"
                                              label="Button Label Hindi"
                                              value={
                                                (cData as IMonthlyConfig)
                                                  ?.timerCountdownSection?.title
                                                  ?.hi || ''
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
                                          </>
                                        </TabsContent>
                                      </Tabs>
                                    </>
                                  )}
                                </Tabs>

                                {/* Add / Remove Buttons
                                <div className="mt-4 flex gap-2">
                                  <Button
                                    type="button"
                                    onClick={addOverviewItem}
                                    className="px-3 text-white hover:bg-green-500"
                                  >
                                    +
                                  </Button>
                                  {overviewList.length > 1 && (
                                    <Button
                                      type="button"
                                      onClick={() => removeOverviewItem(index)}
                                      className="bg-gray-400 px-3 text-white hover:bg-red-500"
                                    >
                                      -
                                    </Button>
                                  )}
                                </div> */}
                              </div>
                            ))}
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  <CardFooter className="flex justify-center px-0 pb-4">
                    <Button type="submit" disabled={loading || !selectedDesign}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Submit'
                      )}
                    </Button>
                  </CardFooter>
                </>
              </Form>
            )}
          </CardContent>
        </Card>

        <Dialog
          open={!!previewImage}
          onOpenChange={(open) => !open && setPreviewImage(null)}
        >
          <DialogContent className="sm:max-w-3xl">
            <div className="relative w-full">
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Design Preview"
                  className="h-auto max-h-[80vh] w-full object-contain"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PageContainer>
  );
};

export default ListForm;
