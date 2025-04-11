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
  const [design1LeftImage, setDesign1LeftImage] = useState<File | null>(null);
  const [design1RightImage, setDesign1RightImage] = useState<File | null>(null);
  const [design1FeaturedImage, setDesign1FeaturedImage] = useState<File | null>(
    null
  );
  const [design4FeaturedImage, setDesign4FeaturedImage] = useState<File | null>(
    null
  );
  const [design1DetailSectionBtImage, setDesign1DetailSectionBtImage] =
    useState<File | null>(null);
  const [design2DetailSectionBtImage, setDesign2DetailSectionBtImage] =
    useState<File | null>(null);
  const [design4DetailSectionBtImage, setDesign4DetailSectionBtImage] =
    useState<File | null>(null);

  const [design2HeaderBottomImage, setDesign2HeaderBottomImage] =
    useState<File | null>(null);
  const [design2BackgroundImage, setDesign2BackgroundImage] =
    useState<File | null>(null);
  const [design3BackgroundImage, setDesign3BackgroundImage] =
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
                              name="design1.backgroundSection.scrollCSSId"
                              label="Scroll CSS ID"
                              value={
                                (cData as IAnnuallySection)?.design1
                                  ?.backgroundSection?.scrollCSSId
                              }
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
                              (cData as IAnnuallySection)?.design1
                                ?.headerSection?.active
                            }
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'design1.headerSection.active',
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
                                  design1LeftImage ? [design1LeftImage] : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign1LeftImage(newFiles[0] || null);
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
                              <>
                                {typeof (cData as IAnnuallySection)?.design1
                                  ?.headerSection?.leftImage === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design1
                                            ?.headerSection?.leftImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                              <FormLabel className="pt-4">
                                Right Heading Image
                              </FormLabel>
                              <FileUploader
                                value={
                                  design1RightImage ? [design1RightImage] : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign1RightImage(newFiles[0] || null);
                                  handleInputChange({
                                    target: {
                                      name: 'design1.headerSection.rightImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />
                              <>
                                {typeof (cData as IAnnuallySection)?.design1
                                  ?.headerSection?.rightImage === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design1
                                            ?.headerSection?.rightImage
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
                                    name="design1.headerSection.title.en"
                                    label="Title English"
                                    value={
                                      (cData as IAnnuallySection)?.design1
                                        ?.headerSection?.title?.en || ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design1.headerSection.title.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="design1.headerSection.shortDescription.en"
                                    // control={form.control}
                                    label="Short Description English"
                                    placeholder="Enter short description english"
                                    value={
                                      (cData as IAnnuallySection)?.design1
                                        ?.headerSection?.shortDescription?.en ||
                                      ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design1.headerSection.shortDescription.en',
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
                                  <CustomTextEditor
                                    name="design1.headerSection.title.hi"
                                    label="Title Hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design1
                                        ?.headerSection?.title?.hi || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design1.headerSection.title.hi',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="design1.headerSection.shortDescription.hi"
                                    label="Short Description Hindi"
                                    placeholder="Enter Short description hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design1
                                        ?.headerSection?.shortDescription?.hi ||
                                      ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design1.headerSection.shortDescription.hi',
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
                                  design1FeaturedImage
                                    ? [design1FeaturedImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign1FeaturedImage(newFiles[0] || null);
                                  handleInputChange({
                                    target: {
                                      name: 'design1.featuredImageSection.featuredImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />{' '}
                              <>
                                {typeof (cData as IAnnuallySection)?.design1
                                  ?.featuredImageSection?.featuredImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design1
                                            ?.featuredImageSection
                                            ?.featuredImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <CustomDropdown
                              label="Image Alignment"
                              name="design1.featuredImageSection.imageAlignment"
                              required={true}
                              placeholder="Select Content Type"
                              value={
                                (cData as IAnnuallySection)?.design1
                                  ?.featuredImageSection?.imageAlignment
                              }
                              defaultValue={
                                (cData as IAnnuallySection)?.design1
                                  ?.featuredImageSection?.imageAlignment || ''
                              }
                              data={[
                                { _id: 'left', name: 'Left' },
                                { _id: 'right', name: 'Right' }
                              ]}
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'design1.featuredImageSection.imageAlignment',
                                    value: value.value
                                  }
                                })
                              }
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Detail 1 Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                        </CardHeader>

                        <CardContent>
                          <div className="itmes-center mt-5 flex gap-10">
                            <FormLabel className="mb-5 text-sm font-normal">
                              Display Button
                            </FormLabel>
                            <Switch
                              className="!m-0"
                              checked={
                                (cData as IAnnuallySection)?.design1
                                  ?.detailSection?.buttonActive
                              }
                              // onCheckedChange={handleToggle}
                              onCheckedChange={(checked: any) =>
                                handleInputChange({
                                  target: {
                                    type: 'checkbox',
                                    name: 'design1.detailSection.buttonActive',
                                    checked
                                  }
                                })
                              }
                              aria-label="Toggle Active Status"
                            />
                          </div>
                          {(cData as IAnnuallySection)?.design1?.detailSection
                            ?.buttonActive && (
                            <>
                              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {/* Button Link */}
                                <CustomTextField
                                  name="design1.detailSection.buttonLink"
                                  label="Button Link"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.buttonLink || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Alignment */}
                                <CustomDropdown
                                  label="Button Alignment"
                                  name="design1.detailSection.buttonAlignment"
                                  required={true}
                                  placeholder="Select Button Alignment Type"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.buttonAlignment
                                  }
                                  defaultValue={''}
                                  data={[
                                    { _id: 'left', name: 'Left' },
                                    { _id: 'right', name: 'Right' },
                                    { _id: 'center', name: 'Center' }
                                  ]}
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.buttonAlignment',
                                        value: value.value
                                      }
                                    })
                                  }
                                />
                                {/* Button Label Color */}
                                <CustomTextField
                                  name="design1.detailSection.buttonLabelColor"
                                  label="Button Label Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Background Color */}
                                <CustomTextField
                                  name="design1.detailSection.buttonLabelColor"
                                  label="Button Background Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>

                              <FormItem className="space-y-3">
                                <FormLabel>Button Logo Image</FormLabel>
                                <FileUploader
                                  value={
                                    design1DetailSectionBtImage
                                      ? [design1DetailSectionBtImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign2DetailSectionBtImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.buttonLogoImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallySection)?.design1
                                    ?.detailSection?.buttonLogoImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallySection)?.design1
                                              ?.detailSection?.buttonLogoImage
                                          }
                                        />
                                      </div>
                                    </>
                                  )}
                                </>
                              </FormItem>
                            </>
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
                                  name="design1.detailSection.title.en"
                                  label="Title English"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.title?.en || ''
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design1.detailSection.description.en"
                                  // control={form.control}
                                  label="Description English"
                                  placeholder="Enter description english"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.description?.en
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.description.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>

                              {/* button label English*/}
                              {(cData as IAnnuallySection)?.design1
                                ?.detailSection?.buttonActive && (
                                <CustomTextField
                                  name="design1.detailSection.buttonLabel.en"
                                  label="Button Label English"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.buttonLabel?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              )}
                            </TabsContent>

                            <TabsContent value="hindi">
                              <div className="space-y-3">
                                <CustomTextEditor
                                  name="design1.detailSection.title.hi"
                                  label="Title Hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design1.detailSection.description.hi"
                                  label="Description Hindi"
                                  placeholder="Enter description hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design1
                                      ?.detailSection?.description?.hi || ''
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design1.detailSection.description.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                {(cData as IAnnuallySection)?.design1
                                  ?.detailSection?.buttonActive && (
                                  <CustomTextField
                                    name="design1.detailSection.buttonLabel.hi"
                                    label="Button Label Hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design1
                                        ?.detailSection?.buttonLabel?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                )}
                              </div>
                            </TabsContent>
                          </Tabs>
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
                                name="design2.backgroundSection.sequence"
                                label="Sequence"
                                type="number"
                                value={
                                  (cData as IAnnuallySection)?.design2
                                    ?.backgroundSection?.sequence || ''
                                }
                                onChange={handleInputChange}
                              />
                              <FormLabel>Background Image</FormLabel>
                              <FileUploader
                                value={
                                  design2BackgroundImage
                                    ? [design2BackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign2BackgroundImage(
                                    newFiles[0] || null
                                  );
                                  handleInputChange({
                                    target: {
                                      name: 'design2.backgroundSection.backgroundImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />{' '}
                              <>
                                {typeof (cData as IAnnuallySection)?.design2
                                  ?.backgroundSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design2
                                            ?.backgroundSection?.backgroundImage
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
                        </CardHeader>

                        <CardContent>
                          <CustomDropdown
                            // control={form.control}
                            label="Detail Alignment"
                            name="design2.detailSection.detailAlignment"
                            required={true}
                            placeholder="Select Content Type"
                            value={
                              (cData as IAnnuallySection)?.design2
                                ?.detailSection?.detailAlignment
                            }
                            defaultValue={
                              (cData as IAnnuallySection)?.design2
                                ?.detailSection?.detailAlignment || ''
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
                                  name: 'design2.detailSection.detailAlignment',
                                  value: value.value
                                }
                              })
                            }
                          />

                          <div className="itmes-center mt-5 flex gap-10">
                            <FormLabel className="mb-5 text-sm font-normal">
                              Display Button
                            </FormLabel>
                            <Switch
                              className="!m-0"
                              checked={
                                (cData as IAnnuallySection)?.design2
                                  ?.detailSection?.buttonActive
                              }
                              // onCheckedChange={handleToggle}
                              onCheckedChange={(checked: any) =>
                                handleInputChange({
                                  target: {
                                    type: 'checkbox',
                                    name: 'design2.detailSection.buttonActive',
                                    checked
                                  }
                                })
                              }
                              aria-label="Toggle Active Status"
                            />
                          </div>
                          {(cData as IAnnuallySection)?.design2?.detailSection
                            ?.buttonActive && (
                            <>
                              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {/* Button Link */}
                                <CustomTextField
                                  name="design2.detailSection.buttonLink"
                                  label="Button Link"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.buttonLink || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Alignment */}
                                <CustomDropdown
                                  label="Button Alignment"
                                  name="design2.detailSection.buttonAlignment"
                                  required={true}
                                  placeholder="Select Button Alignment Type"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.buttonAlignment
                                  }
                                  defaultValue={''}
                                  data={[
                                    { _id: 'left', name: 'Left' },
                                    { _id: 'right', name: 'Right' },
                                    { _id: 'center', name: 'Center' }
                                  ]}
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.buttonAlignment',
                                        value: value.value
                                      }
                                    })
                                  }
                                />
                                {/* Button Label Color */}
                                <CustomTextField
                                  name="design2.detailSection.buttonLabelColor"
                                  label="Button Label Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Background Color */}
                                <CustomTextField
                                  name="design2.detailSection.buttonLabelColor"
                                  label="Button Background Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>

                              <FormItem className="space-y-3">
                                <FormLabel>Button Logo Image</FormLabel>
                                <FileUploader
                                  value={
                                    design2DetailSectionBtImage
                                      ? [design2DetailSectionBtImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign2DetailSectionBtImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.buttonLogoImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallySection)?.design2
                                    ?.detailSection?.buttonLogoImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallySection)?.design2
                                              ?.detailSection?.buttonLogoImage
                                          }
                                        />
                                      </div>
                                    </>
                                  )}
                                </>
                              </FormItem>
                            </>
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
                                  name="design2.detailSection.title.en"
                                  label="Title English"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.title?.en || ''
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design2.detailSection.shortDescription.en"
                                  // control={form.control}
                                  label="Short Description English"
                                  placeholder="Enter short description english"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.shortDescription?.en
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.shortDescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              {(cData as IAnnuallySection)?.design2
                                ?.detailSection?.buttonActive && (
                                <CustomTextField
                                  name="design2.detailSection.buttonLabel.hi"
                                  label="Button Label Hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.buttonLabel?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              )}
                            </TabsContent>

                            <TabsContent value="hindi">
                              <div className="space-y-3">
                                <CustomTextEditor
                                  name="design2.detailSection.title.hi"
                                  label="Title Hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design2.detailSection.shortDescription.hi"
                                  label="Short Description Hindi"
                                  placeholder="Enter short description hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design2
                                      ?.detailSection?.shortDescription?.hi ||
                                    ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.detailSection.shortDescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                {(cData as IAnnuallySection)?.design2
                                  ?.detailSection?.buttonActive && (
                                  <CustomTextField
                                    name="design2.detailSection.buttonLabel.hi"
                                    label="Button Label Hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design2
                                        ?.detailSection?.buttonLabel?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                )}
                              </div>
                            </TabsContent>
                          </Tabs>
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
                                name="design3.backgroundSection.sequence"
                                label="Sequence"
                                type="number"
                                value={
                                  (cData as IAnnuallySection)?.design3
                                    ?.backgroundSection?.sequence || ''
                                }
                                onChange={handleInputChange}
                              />
                              <FormLabel>Background Image</FormLabel>
                              <FileUploader
                                value={
                                  design3BackgroundImage
                                    ? [design3BackgroundImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign3BackgroundImage(
                                    newFiles[0] || null
                                  );
                                  handleInputChange({
                                    target: {
                                      name: 'design3.backgroundSection.backgroundImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />{' '}
                              <>
                                {typeof (cData as IAnnuallySection)?.design3
                                  ?.backgroundSection?.backgroundImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design3
                                            ?.backgroundSection?.backgroundImage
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
                        </CardHeader>

                        <CardContent>
                          <CustomDropdown
                            label="Title Alignment"
                            name="design3.detailSection.titleAlignment"
                            required={true}
                            placeholder="Select Title Alignment"
                            value={
                              (cData as IAnnuallySection)?.design3
                                ?.detailSection?.titleAlignment
                            }
                            defaultValue={
                              (cData as IAnnuallySection)?.design3
                                ?.detailSection?.titleAlignment || ''
                            }
                            data={[
                              { _id: 'left', name: 'Left' },
                              { _id: 'right', name: 'Right' }
                            ]}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'design3.detailSection.titleAlignment',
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
                                    name="design3.detailSection.title.en"
                                    label="Title English"
                                    value={
                                      (cData as IAnnuallySection)?.design3
                                        ?.detailSection?.title?.en || ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design3.detailSection.title.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="design3.detailSection.shortDescription.en"
                                    label="Short Description English"
                                    placeholder="Enter short description english"
                                    value={
                                      (cData as IAnnuallySection)?.design3
                                        ?.detailSection?.shortDescription?.en ||
                                      ''
                                    }
                                    onChange={(value: any) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design3.detailSection.shortDescription.en',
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
                                  <CustomTextEditor
                                    name="design3.detailSection.title.hi"
                                    label="Title Hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design3
                                        ?.detailSection?.title?.hi || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design3.detailSection.title.hi',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextEditor
                                    name="design3.detailSection.shortDescription.hi"
                                    label="Short Description Hindi"
                                    placeholder="Enter short description hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design3
                                        ?.detailSection?.shortDescription?.hi ||
                                      ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design3.detailSection.shortDescription.hi',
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
                                          name=""
                                          label="Logo Title (English)"
                                          placeholder="Enter title in English"
                                          value={
                                            (cData as IAnnuallySection)?.design3
                                              ?.logoSection?.logoTitle?.en || ''
                                          }
                                          onChange={handleInputChange}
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
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <CustomTextField
                              name="design4.backgroundSection.value"
                              label="Background Color"
                              type="color"
                              value={
                                (cData as IAnnuallySection)?.design4
                                  ?.backgroundSection?.value || ''
                              }
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="design4.backgroundSection.sequence"
                              label="Sequence"
                              type="number"
                              value={
                                (cData as IAnnuallySection)?.design4
                                  ?.backgroundSection?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />

                            <CustomTextField
                              name="design4.backgroundSection.scrollCSSId"
                              label="Scroll CSS ID"
                              value={
                                (cData as IAnnuallySection)?.design4
                                  ?.backgroundSection?.scrollCSSId
                              }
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
                                  design4FeaturedImage
                                    ? [design4FeaturedImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setOverviewBackgroundImage(
                                    newFiles[0] || null
                                  );
                                  handleInputChange({
                                    target: {
                                      name: 'design4.featuredImageSection.featuredImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />{' '}
                              <>
                                {typeof (cData as IAnnuallySection)?.design4
                                  ?.featuredImageSection?.featuredImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallySection)?.design4
                                            ?.featuredImageSection
                                            ?.featuredImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <CustomDropdown
                              label="Image Alignment"
                              name="design4.featuredImageSection.imageAlignment"
                              required={true}
                              placeholder="Select Content Type"
                              value={
                                (cData as IAnnuallySection)?.design4
                                  ?.featuredImageSection?.imageAlignment
                              }
                              defaultValue={
                                (cData as IAnnuallySection)?.design4
                                  ?.featuredImageSection?.imageAlignment || ''
                              }
                              data={[
                                { _id: 'left', name: 'Left' },
                                { _id: 'right', name: 'right' }
                              ]}
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'design4.featuredImageSection.imageAlignment',
                                    value: value.value
                                  }
                                })
                              }
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Detail Section 4*/}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>DETAIL SECTION</CardTitle>
                        </CardHeader>

                        <CardContent>
                          <div className="itmes-center mt-5 flex gap-10">
                            <FormLabel className="mb-5 text-sm font-normal">
                              Display Button
                            </FormLabel>
                            <Switch
                              className="!m-0"
                              checked={
                                (cData as IAnnuallySection)?.design4
                                  ?.detailSection?.buttonActive
                              }
                              // onCheckedChange={handleToggle}
                              onCheckedChange={(checked: any) =>
                                handleInputChange({
                                  target: {
                                    type: 'checkbox',
                                    name: 'design4.detailSection.buttonActive',
                                    checked
                                  }
                                })
                              }
                              aria-label="Toggle Active Status"
                            />
                          </div>
                          {(cData as IAnnuallySection)?.design4?.detailSection
                            ?.buttonActive && (
                            <>
                              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                {/* Button Link */}
                                <CustomTextField
                                  name="design4.detailSection.buttonLink"
                                  label="Button Link"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.buttonLink || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Alignment */}
                                <CustomDropdown
                                  label="Button Alignment"
                                  name="design4.detailSection.buttonAlignment"
                                  required={true}
                                  placeholder="Select Button Alignment Type"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.buttonAlignment
                                  }
                                  defaultValue={''}
                                  data={[
                                    { _id: 'left', name: 'Left' },
                                    { _id: 'right', name: 'Right' },
                                    { _id: 'center', name: 'Center' }
                                  ]}
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.buttonAlignment',
                                        value: value.value
                                      }
                                    })
                                  }
                                />
                                {/* Button Label Color */}
                                <CustomTextField
                                  name="design4.detailSection.buttonLabelColor"
                                  label="Button Label Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />

                                {/* Button Background Color */}
                                <CustomTextField
                                  name="design4.detailSection.buttonLabelColor"
                                  label="Button Background Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.buttonLabelColor || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>

                              <FormItem className="space-y-3">
                                <FormLabel>Button Logo Image</FormLabel>
                                <FileUploader
                                  value={
                                    design4DetailSectionBtImage
                                      ? [design4DetailSectionBtImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign4DetailSectionBtImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.buttonLogoImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallySection)?.design4
                                    ?.detailSection?.buttonLogoImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallySection)?.design4
                                              ?.detailSection?.buttonLogoImage
                                          }
                                        />
                                      </div>
                                    </>
                                  )}
                                </>
                              </FormItem>
                            </>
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
                                  name="design4.detailSection.title.en"
                                  label="Title English"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.title?.en || ''
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design4.detailSection.description.en"
                                  // control={form.control}
                                  label="Description English"
                                  placeholder="Enter Description English"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.description?.en
                                  }
                                  onChange={(value: any) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.description.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              {(cData as IAnnuallySection)?.design4
                                ?.detailSection?.buttonActive && (
                                <CustomTextField
                                  name="design4.detailSection.buttonLabel.en"
                                  label="Button Label English"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.buttonLabel?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              )}
                            </TabsContent>

                            <TabsContent value="hindi">
                              <div className="space-y-3">
                                <CustomTextEditor
                                  name="design4.detailSection.title.hi"
                                  label="Title Hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                <CustomTextEditor
                                  name="design4.detailSection.description.hi"
                                  label="Description Hindi"
                                  placeholder="Enter Description Hindi"
                                  value={
                                    (cData as IAnnuallySection)?.design4
                                      ?.detailSection?.description?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design4.detailSection.description.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                                {(cData as IAnnuallySection)?.design4
                                  ?.detailSection?.buttonActive && (
                                  <CustomTextField
                                    name="design4.detailSection.buttonLabel.hi"
                                    label="Button Label Hindi"
                                    value={
                                      (cData as IAnnuallySection)?.design4
                                        ?.detailSection?.buttonLabel?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                )}
                              </div>
                            </TabsContent>
                          </Tabs>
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
