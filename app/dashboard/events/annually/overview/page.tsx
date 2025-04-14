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
import design1 from '../overview/utils/sec1.png';
import design2 from '../overview/utils/sec2.png';
import design3 from '../overview/utils/sec3.png';
import { toast } from 'sonner';
import { Switch } from '@/components/ui/switch';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { useSearchParams } from 'next/navigation';
import {
  addEditAnnualOverviewConfig,
  fetchAnnualOverview,
  IAnnuallyOverview,
  updateAnnualOverviewData
} from '@/redux/slices/events/annually/utils/overviewEventSlice';

type DesignOption = {
  id: string;
  src: any;
};

const designOptions: DesignOption[] = [
  { id: 'design1', src: design1 },
  { id: 'design2', src: design2 },
  { id: 'design3', src: design3 }
];

const defaultDesignState = {
  design1: true,
  design2: false,
  design3: false
};

const Page = () => {
  const [designState, setDesignState] = useState<{ [key: string]: boolean }>(
    defaultDesignState
  );
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const eventId = searchParams.get('eventId');
  const [showForm, setShowForm] = useState(true);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const [design1BackgroundImage, setDesign1BackgroundImage] =
    useState<File | null>(null);
  const [design2BackgroundImage, setDesign2BackgroundImage] =
    useState<File | null>(null);
  const [design3BackgroundImage, setDesign3BackgroundImage] =
    useState<File | null>(null);

  const [design1FeaturedImage, setDesign1FeaturedImage] = useState<File | null>(
    null
  );
  const [design2FeaturedImage, setDesign2FeaturedImage] = useState<File | null>(
    null
  );

  const [design1HeaderBottomImage, setDesign1HeaderBottomImage] =
    useState<File | null>(null);
  const [design2HeaderBottomImage, setDesign2HeaderBottomImage] =
    useState<File | null>(null);
  const [design3HeaderBottomImage, setDesign3HeaderBottomImage] =
    useState<File | null>(null);

  const [design1ButtonLogoImage, setDesign1ButtonLogoImage] =
    useState<File | null>(null);
  const [design2ButtonLogoImage, setDesign2ButtonLogoImage] =
    useState<File | null>(null);
  const [design3ButtonLogoImage, setDesign3ButtonLogoImage] =
    useState<File | null>(null);

  const {
    annuallyOverviewState: { data: cData, addEditLoading }
  } = useAppSelector((state) => state.annualyOverview);

  const [overviewList, setOverviewList] = useState([
    {
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  type ItemType = {
    logoImage: File | null;
    title: { en: string; hi: string };
    description: { en: string; hi: string };
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      logoImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const containerRef = React.useRef<HTMLDivElement>(null);

  console.log('The cData value is:', cData);
  console.log('The Design State Value is:', designState);

  const form = useForm([]);

  React.useEffect(() => {
    if (eventId) {
      dispatch(fetchAnnualOverview(eventId));
      dispatch(updateAnnualOverviewData({ eventId: eventId }));
    }
  }, [eventId]);

  const handleDesignSelect = (id: string) => {
    const updatedState = Object.fromEntries(
      Object.keys(designState).map((key) => [key, key === id])
    );
    setDesignState(updatedState);
    setShowForm(true);
    dispatch(updateAnnualOverviewData({ ['designState']: updatedState }));
  };

  const selectedDesign = Object.keys(designState).find(
    (key) => designState[key]
  );

  React.useEffect(() => {
    // If the Redux state is empty, initialize it with the local state
    if (!(cData as IAnnuallyOverview)?.designState) {
      dispatch(updateAnnualOverviewData({ designState: designState }));
    }
  }, [(cData as IAnnuallyOverview)?.designState, dispatch, designState]);

  React.useEffect(() => {
    if (cData && !Array.isArray(cData)) {
      const fetchedList =
        (cData as IAnnuallyOverview)?.design1?.overviewListSection || [];

      const normalizedList = fetchedList.map((item) => ({
        title: {
          en: item.title?.en ?? '',
          hi: item.title?.hi ?? ''
        },
        description: {
          en: item.description?.en ?? '',
          hi: item.description?.hi ?? ''
        }
      }));

      setOverviewList(normalizedList);
    }
  }, [(cData as IAnnuallyOverview)?.design1?.overviewListSection]);

  React.useEffect(() => {
    if (cData?.designState) {
      setDesignState(cData.designState);
    }
  }, [cData?.designState]);

  React.useEffect(() => {
    const selectedKey = Object.keys(designState).find(
      (key) => designState[key]
    );
    if (selectedKey && containerRef.current) {
      const designElement = containerRef.current.querySelector(
        `[data-design-id="${selectedKey}"]`
      ) as HTMLElement;
      if (designElement) {
        designElement.scrollIntoView({ behavior: 'smooth', inline: 'center' });
      }
    }
  }, [designState]);

  console.log(
    'The selectedDesign and designState value is:',
    selectedDesign,
    designState
  );
  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateAnnualOverviewData({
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
      console.log('The Handle Submit Button is Called');
      dispatch(addEditAnnualOverviewConfig(eventId)).then((response: any) => {
        if (!response?.error) {
          // setDesign1HeaderBottomImage(null);
          // setFaqBottomImage(null);
          // setArticleNewsBlogLogoImage(null);
          // setSocialImpactLogoImage(null);
          // setGalleryLogoImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error: any) {
      toast.error('Something Went Wrong');
    }
  };

  // For Design 1 Overview List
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
    dispatch(
      updateAnnualOverviewData({ ['design1.overviewListSection']: updated })
    );
  };

  const handleOverviewChange = (
    index: number,
    field: 'title' | 'description',
    lang: 'en' | 'hi',
    value: string
  ) => {
    console.log('The HandleOverView Changed is Called');

    // Deep clone the target object
    const updated = overviewList.map((item, i) => {
      if (i !== index) return item;
      return {
        ...item,
        [field]: {
          ...item[field],
          [lang]: value
        }
      };
    });

    setOverviewList(updated);
    dispatch(
      updateAnnualOverviewData({ ['design1.overviewListSection']: updated })
    );
  };

  const handleItemsInputChange = (
    index: number,
    lang: string,
    field: 'title' | 'description',
    value: string
  ) => {
    // Deep clone the array
    const updatedItems = [...items];

    // Clone the specific item at index and then the nested objects
    const updatedItem = { ...updatedItems[index] };

    // Deep clone the 'title' or 'description' fields
    updatedItem[field] = {
      ...updatedItem[field],
      [lang]: value
    };

    // Replace the modified item with the updated item
    updatedItems[index] = updatedItem;

    // Update the state and dispatch the update
    setItems(updatedItems);
    dispatch(
      updateAnnualOverviewData({
        [`${selectedDesign}.extraDetailListSection.extraDetails`]: updatedItems
      })
    );
  };

  const handleFileChange = (index: number, file: File | null) => {
    // Deep clone the array
    const updatedItems = [...items];

    // Clone the specific item at index
    const updatedItem = { ...updatedItems[index] };

    // Update the logoImage field (handling the mutable file object)
    updatedItem.logoImage = file;

    // Replace the modified item with the updated item
    updatedItems[index] = updatedItem;

    // Update the state and dispatch the update
    setItems(updatedItems);
    dispatch(
      updateAnnualOverviewData({
        [`${selectedDesign}.extraDetailListSection.extraDetails`]: updatedItems
      })
    );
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

  console.log('The items List value is:', items);

  return (
    <PageContainer>
      <div className="container mx-auto px-4 py-8">
        <Card className="mx-auto mb-16 w-full">
          <CardHeader>
            <CardTitle className="text-left text-2xl font-bold">
              Overview Page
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
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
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
                      {/* Heading Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>HEADING SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IAnnuallyOverview)?.design1
                                ?.headerSection?.active
                            }
                            // onCheckedChange={handleToggle}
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
                        {(cData as IAnnuallyOverview)?.design1?.headerSection
                          ?.active && (
                          <CardContent>
                            <form className="space-y-8">
                              <FormItem className="space-y-3">
                                <FormLabel>Heading Bottom Image</FormLabel>
                                <FileUploader
                                  value={
                                    design1HeaderBottomImage
                                      ? [design1HeaderBottomImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign1HeaderBottomImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design1.headerSection.bottomImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallyOverview)?.design1
                                    ?.headerSection?.bottomImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallyOverview)
                                              ?.design1?.headerSection
                                              ?.bottomImage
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
                                      label="Header Section Title English"
                                      value={
                                        (cData as IAnnuallyOverview)?.design1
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
                                    <CustomTextField
                                      name="design1.headerSection.shortDescription.en"
                                      // control={form.control}
                                      label="Header Short Description English"
                                      placeholder="Enter Header Short Description English"
                                      value={
                                        (cData as IAnnuallyOverview)?.design1
                                          ?.headerSection?.shortDescription
                                          ?.en || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>

                                <TabsContent value="hindi">
                                  <div className="space-y-3">
                                    <CustomTextEditor
                                      name="design1.header.title.hi"
                                      label="Header Section Title Hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design1
                                          ?.headerSection?.title?.hi || ''
                                      }
                                      onChange={(value: any) =>
                                        handleInputChange({
                                          target: {
                                            name: 'design1.headerSection.title.hi',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                    <CustomTextField
                                      name="design1.headerSection.shortDescription.hi"
                                      // control={form.control}
                                      label="Header Short Description Hindi"
                                      placeholder="Enter Header Short Description Hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design1
                                          ?.headerSection?.shortDescription
                                          ?.hi || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </form>
                          </CardContent>
                        )}
                      </Card>

                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <RadioGroup
                              className="flex space-x-4"
                              value={
                                (cData as IAnnuallyOverview)?.design1
                                  ?.backgroundSection?.type || ''
                              }
                              onValueChange={(value: 'image' | 'color') =>
                                handleInputChange({
                                  target: {
                                    name: 'design1.backgroundSection.type',
                                    value: value
                                  }
                                })
                              }
                            >
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="image" />
                                <span>Image</span>
                              </label>
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="color" />
                                <span>Color</span>
                              </label>
                            </RadioGroup>
                            {(cData as IAnnuallyOverview)?.design1
                              ?.backgroundSection?.type === 'image' && (
                              <FormItem className="space-y-3">
                                <FormLabel>Background Image</FormLabel>
                                <FileUploader
                                  value={
                                    design1BackgroundImage
                                      ? [design1BackgroundImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign1BackgroundImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design1.backgroundSection.value',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                                {typeof (cData as IAnnuallyOverview)?.design1
                                  ?.backgroundSection?.value === 'string' && (
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.backgroundSection?.value || ''
                                      }
                                    />
                                  </div>
                                )}
                              </FormItem>
                            )}
                            {(cData as IAnnuallyOverview)?.design1
                              ?.backgroundSection?.type === 'color' && (
                              <CustomTextField
                                name="design1.backgroundSection.value"
                                label="Background Color"
                                type="color"
                                value={
                                  (cData as IAnnuallyOverview)?.design1
                                    ?.backgroundSection?.value || ''
                                }
                                onChange={handleInputChange}
                              />
                            )}
                            <CustomTextField
                              name="design1.backgroundSection.scrollCSSId"
                              label="Scroll CSS ID"
                              value={
                                (cData as IAnnuallyOverview)?.design1
                                  ?.backgroundSection?.scrollCSSId || ''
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
                                {typeof (cData as IAnnuallyOverview)?.design1
                                  ?.featuredImageSection?.featuredImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallyOverview)?.design1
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
                              // control={form.control}
                              label="Image Alignment"
                              name="design1.featuredImageSection.imageAlignment"
                              required={true}
                              placeholder="Select Content Type"
                              value={
                                (cData as IAnnuallyOverview)?.design1
                                  ?.featuredImageSection?.imageAlignment
                              }
                              defaultValue={
                                (cData as IAnnuallyOverview)?.design1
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
                            <div className="itmes-center flex gap-10">
                              <FormLabel className="text-sm font-normal">
                                Display Button
                              </FormLabel>
                              <Switch
                                className="!m-0"
                                checked={
                                  (cData as IAnnuallyOverview)?.design1
                                    ?.featuredImageSection?.buttonActive
                                }
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'design1.featuredImageSection.buttonActive',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                            </div>
                            {(cData as IAnnuallyOverview)?.design1
                              ?.featuredImageSection?.buttonActive && (
                              <>
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                  {/* Button Link */}
                                  <CustomTextField
                                    name="design1.featuredImageSection.buttonLink"
                                    label="Button Link"
                                    value={
                                      (cData as IAnnuallyOverview)?.design1
                                        ?.featuredImageSection?.buttonLink
                                    }
                                    onChange={handleInputChange}
                                  />

                                  {/* Button Alignment */}
                                  <CustomDropdown
                                    label="Button Alignment"
                                    name="design1.featuredImageSection.buttonAlignment"
                                    required={true}
                                    placeholder="Select Button Alignment Type"
                                    value={
                                      (cData as IAnnuallyOverview)?.design1
                                        ?.featuredImageSection?.buttonAlignment
                                    }
                                    defaultValue={
                                      (cData as IAnnuallyOverview)?.design1
                                        ?.featuredImageSection
                                        ?.buttonAlignment || ''
                                    }
                                    data={[
                                      { _id: 'left', name: 'Left' },
                                      { _id: 'right', name: 'Right' },
                                      { _id: 'center', name: 'Center' }
                                    ]}
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design1.featuredImageSection.buttonAlignment',
                                          value: value.value
                                        }
                                      })
                                    }
                                  />
                                  {/* Button Label Color */}
                                  <CustomTextField
                                    name="design1.featuredImageSection.buttonLabelColor"
                                    label="Button Label Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design1
                                        ?.featuredImageSection
                                        ?.buttonLabelColor || ''
                                    }
                                    onChange={handleInputChange}
                                  />

                                  {/* Button Background Color */}
                                  <CustomTextField
                                    name="design1.featuredImageSection.buttonBgColor"
                                    label="Button Background Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design1
                                        ?.featuredImageSection?.buttonBgColor ||
                                      ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <FormItem className="space-y-3">
                                  <FormLabel>Button Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      design1ButtonLogoImage
                                        ? [design1ButtonLogoImage]
                                        : []
                                    }
                                    onValueChange={(newFiles: any) => {
                                      setDesign1ButtonLogoImage(
                                        newFiles[0] || null
                                      );
                                      handleInputChange({
                                        target: {
                                          name: 'design1.featuredImageSection.buttonLogoImage',
                                          type: 'file',
                                          files: newFiles
                                        }
                                      });
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />{' '}
                                  <>
                                    {typeof (cData as IAnnuallyOverview)
                                      ?.design1?.featuredImageSection
                                      ?.buttonLogoImage === 'string' && (
                                      <>
                                        <div className="max-h-48 space-y-4">
                                          <FileViewCard
                                            existingImageURL={
                                              (cData as IAnnuallyOverview)
                                                ?.design1?.featuredImageSection
                                                ?.buttonLogoImage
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
                                        name="design1.featuredImageSection.buttonLabel.en"
                                        label="Button Label English"
                                        placeholder="Enter the Button Label English"
                                        value={
                                          (cData as IAnnuallyOverview)?.design1
                                            ?.featuredImageSection?.buttonLabel
                                            ?.en || ''
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </div>
                                  </TabsContent>

                                  <TabsContent value="hindi">
                                    <div className="space-y-3">
                                      <CustomTextField
                                        name="design1.featuredImageSection.buttonLabel.hi"
                                        label="Button Label Hindi"
                                        placeholder="Enter the Button Label Hindi"
                                        value={
                                          (cData as IAnnuallyOverview)?.design1
                                            ?.featuredImageSection?.buttonLabel
                                            ?.hi || ''
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </div>
                                  </TabsContent>
                                </Tabs>
                              </>
                            )}
                          </form>
                        </CardContent>
                      </Card>

                      {/* Overveiw List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>OVERVIEW LIST SECTION</CardTitle>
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
                                      name="item.title.en"
                                      label="Overview Title (English)"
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
                                      label="Overview Description (English)"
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
                                      name="item.title.hi"
                                      label="Overview Title (Hindi)"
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
                                      label="Overview Description (Hindi)"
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
                                </Tabs>

                                {/* Add / Remove Buttons */}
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
                                </div>
                              </div>
                            ))}
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {designState?.design2 && (
                    <>
                      {/* Heading Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>HEADING SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IAnnuallyOverview)?.design2
                                ?.headerSection?.active
                            }
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'design2.headerSection.active',
                                  checked
                                }
                              })
                            }
                            aria-label="Toggle Active Status"
                          />
                        </CardHeader>
                        {(cData as IAnnuallyOverview)?.design2?.headerSection
                          ?.active && (
                          <CardContent>
                            <form className="space-y-8">
                              <FormItem className="space-y-3">
                                <FormLabel>Heading Bottom Image</FormLabel>
                                <FileUploader
                                  value={
                                    design2HeaderBottomImage
                                      ? [design2HeaderBottomImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign2HeaderBottomImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design2.headerSection.bottomImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallyOverview)?.design2
                                    ?.headerSection?.bottomImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallyOverview)
                                              ?.design2?.headerSection
                                              ?.bottomImage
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
                                      name="design2.headerSection.title.en"
                                      label="Header Section Title English"
                                      value={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.headerSection?.title?.en || ''
                                      }
                                      onChange={(value: any) =>
                                        handleInputChange({
                                          target: {
                                            name: 'design2.headerSection.title.en',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                    <CustomTextField
                                      name="design2.headerSection.shortDescription.en"
                                      label="Header Short Description English"
                                      placeholder="Enter header short description english"
                                      value={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.headerSection?.shortDescription
                                          ?.en || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>

                                <TabsContent value="hindi">
                                  <div className="space-y-3">
                                    <CustomTextEditor
                                      name="design2.headerSection.title.hi"
                                      label="Header Section Title Hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.headerSection?.title?.hi || ''
                                      }
                                      onChange={(value: any) =>
                                        handleInputChange({
                                          target: {
                                            name: 'design2.headerSection.title.hi',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                    <CustomTextField
                                      name="design2.headerSection.shortDescription.hi"
                                      label="Header Short Description Hindi"
                                      placeholder="Enter header short description hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.headerSection?.shortDescription
                                          ?.hi || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </form>
                          </CardContent>
                        )}
                      </Card>

                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <RadioGroup
                              className="flex space-x-4"
                              value={
                                (cData as IAnnuallyOverview)?.design2
                                  ?.backgroundSection?.type || ''
                              }
                              onValueChange={(value: 'image' | 'color') =>
                                handleInputChange({
                                  target: {
                                    name: 'design2.backgroundSection.type',
                                    value: value
                                  }
                                })
                              }
                            >
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="image" />
                                <span>Image</span>
                              </label>
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="color" />
                                <span>Color</span>
                              </label>
                            </RadioGroup>
                            {(cData as IAnnuallyOverview)?.design2
                              ?.backgroundSection?.type === 'image' && (
                              <FormItem className="space-y-3">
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
                                        name: 'design2.backgroundSection.value',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                                {typeof (cData as IAnnuallyOverview)?.design2
                                  ?.backgroundSection?.value === 'string' && (
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAnnuallyOverview)?.design2
                                          ?.backgroundSection?.value || ''
                                      }
                                    />
                                  </div>
                                )}
                              </FormItem>
                            )}
                            {(cData as IAnnuallyOverview)?.design2
                              ?.backgroundSection?.type === 'color' && (
                              <CustomTextField
                                name="design2.backgroundSection.value"
                                label="Background Color"
                                type="color"
                                value={
                                  (cData as IAnnuallyOverview)?.design2
                                    ?.backgroundSection?.value || ''
                                }
                                onChange={handleInputChange}
                              />
                            )}
                            <CustomTextField
                              name="design2.backgroundSection.scrollCSSId"
                              label="Scroll CSS ID"
                              value={
                                (cData as IAnnuallyOverview)?.design2
                                  ?.backgroundSection?.scrollCSSId
                              }
                              type="text"
                              onChange={handleInputChange}
                            />
                            <div className="flex flex-row items-center gap-6">
                              <FormLabel className="text-sm font-normal">
                                Overlay Color
                              </FormLabel>
                              <Switch
                                className="!m-0"
                                checked={
                                  (cData as IAnnuallyOverview)?.design2
                                    ?.backgroundSection?.overlayColorActive
                                }
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'design2.backgroundSection.overlayColorActive',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                            </div>
                            {(cData as IAnnuallyOverview)?.design2
                              ?.backgroundSection?.overlayColorActive && (
                              <>
                                <CustomTextField
                                  name="design2.backgroundSection.overlayColor"
                                  label="Background Color"
                                  type="color"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.backgroundSection?.overlayColor || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </>
                            )}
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
                                  design2FeaturedImage
                                    ? [design2FeaturedImage]
                                    : []
                                }
                                onValueChange={(newFiles: any) => {
                                  setDesign2FeaturedImage(newFiles[0] || null);
                                  handleInputChange({
                                    target: {
                                      name: 'design2.featuredImageSection.featuredImage',
                                      type: 'file',
                                      files: newFiles
                                    }
                                  });
                                }}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />{' '}
                              <>
                                {typeof (cData as IAnnuallyOverview)?.design2
                                  ?.featuredImageSection?.featuredImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IAnnuallyOverview)?.design2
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
                              name="design2.featuredImageSection.imageAlignment"
                              required={true}
                              placeholder="Select Content Type"
                              value={
                                (cData as IAnnuallyOverview)?.design2
                                  ?.featuredImageSection?.imageAlignment
                              }
                              defaultValue={
                                (cData as IAnnuallyOverview)?.design2
                                  ?.featuredImageSection?.imageAlignment || ''
                              }
                              data={[
                                { _id: 'left', name: 'Left' },
                                { _id: 'right', name: 'Right' }
                              ]}
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'design2.featuredImageSection.imageAlignment',
                                    value: value.value
                                  }
                                })
                              }
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Overveiw List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>OVERVIEW SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <div className="itmes-center flex gap-10">
                              <FormLabel className="text-sm font-normal">
                                Display Button
                              </FormLabel>
                              <Switch
                                className="!m-0"
                                checked={
                                  (cData as IAnnuallyOverview)?.design2
                                    ?.overviewSection?.buttonActive
                                }
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'design2.overviewSection.buttonActive',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                            </div>
                            {(cData as IAnnuallyOverview)?.design2
                              ?.overviewSection?.buttonActive && (
                              <>
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                  <CustomTextField
                                    name="design2.overviewSection.buttonLink"
                                    label="Button Link"
                                    value={
                                      (cData as IAnnuallyOverview)?.design2
                                        ?.overviewSection?.buttonLink || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomDropdown
                                    label="Button Alignment"
                                    name="design2.overviewSection.buttonAlignment"
                                    required={true}
                                    placeholder="Select Button Alignment Type"
                                    value={
                                      (cData as IAnnuallyOverview)?.design2
                                        ?.overviewSection?.buttonAlignment
                                    }
                                    defaultValue={
                                      (cData as IAnnuallyOverview)?.design2
                                        ?.overviewSection?.buttonAlignment || ''
                                    }
                                    data={[
                                      { _id: 'left', name: 'Left' },
                                      { _id: 'right', name: 'Right' },
                                      { _id: 'center', name: 'Center' }
                                    ]}
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design2.overviewSection.buttonAlignment',
                                          value: value.value
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextField
                                    name="design2.overviewSection.buttonLabelColor"
                                    label="Button Label Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design2
                                        ?.overviewSection?.buttonLabelColor ||
                                      ''
                                    }
                                    onChange={handleInputChange}
                                  />

                                  <CustomTextField
                                    name="design2.overviewSection.buttonBgColor"
                                    label="Button Background Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design2
                                        ?.overviewSection?.buttonBgColor || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <FormItem className="space-y-3">
                                  <FormLabel>Button Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      design2ButtonLogoImage
                                        ? [design2ButtonLogoImage]
                                        : []
                                    }
                                    onValueChange={(newFiles: any) => {
                                      setDesign2ButtonLogoImage(
                                        newFiles[0] || null
                                      );
                                      handleInputChange({
                                        target: {
                                          name: 'design2.overviewSection.buttonLogoImage',
                                          type: 'file',
                                          files: newFiles
                                        }
                                      });
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />{' '}
                                  <>
                                    {typeof (cData as IAnnuallyOverview)
                                      ?.design2?.overviewSection
                                      ?.buttonLogoImage === 'string' && (
                                      <>
                                        <div className="max-h-48 space-y-4">
                                          <FileViewCard
                                            existingImageURL={
                                              (cData as IAnnuallyOverview)
                                                ?.design2?.overviewSection
                                                ?.buttonLogoImage
                                            }
                                          />
                                        </div>
                                      </>
                                    )}
                                  </>
                                </FormItem>
                              </>
                            )}
                            <Tabs defaultValue="english" className="w-full">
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

                              <TabsContent value="english">
                                <CustomTextField
                                  name="design2.overviewSection.title.en"
                                  label="Overview Title (English)"
                                  placeholder="Enter title in English"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.title?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Overview Description (English)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.description?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.overviewSection.description.en',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                                <CustomTextField
                                  name="design2.overviewSection.buttonLabel.en"
                                  label="Button Label English"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.buttonLabel?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </TabsContent>

                              <TabsContent value="hindi">
                                <CustomTextField
                                  name="design2.overviewSection.title.hi"
                                  label="Overview Title (Hindi)"
                                  placeholder="Enter title in Hindi"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Overview Description (Hindi)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.description?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.overviewSection.description.hi',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                                <CustomTextField
                                  name="design2.overviewSection.buttonLabel.hi"
                                  label="Button Label Hindi"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.overviewSection?.buttonLabel?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </TabsContent>
                            </Tabs>
                          </form>
                        </CardContent>
                      </Card>

                      {/* Extra Detials List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>EXTRA DETAILS SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IAnnuallyOverview)?.design2
                                ?.extraDetailListSection?.active
                            }
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'design2.extraDetailListSection.active',
                                  checked
                                }
                              })
                            }
                            aria-label="Toggle Active Status"
                          />
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <Tabs defaultValue="english" className="w-full">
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

                              <TabsContent value="english">
                                <CustomTextField
                                  name="design2.extraDetailListSection.title.en"
                                  label="Extra Detail List Title (English)"
                                  placeholder="Enter title in English"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.extraDetailListSection?.title?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Extra Detail Description (English)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.extraDetailListSection?.description
                                      ?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.extraDetailListSection.description.en',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                              </TabsContent>

                              <TabsContent value="hindi">
                                <CustomTextField
                                  name="design2.extraDetailListSection.title.hi"
                                  label="Extra Detail List Title (Hindi)"
                                  placeholder="Enter title in Hindi"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.extraDetailListSection?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Extra Detail Description (Hindi)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design2
                                      ?.extraDetailListSection?.description
                                      ?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design2.extraDetailListSection.description.hi',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                              </TabsContent>
                            </Tabs>

                            {items?.map((item, index) => (
                              <div
                                key={index}
                                className="relative gap-5 rounded-md border p-4 shadow-sm"
                              >
                                {items.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => removeItem(index)}
                                    className="absolute right-2 top-2"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}

                                <FormItem className="space-y-3">
                                  <FormLabel>Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      item.logoImage ? [item.logoImage] : []
                                    }
                                    onValueChange={(value) => {
                                      if (Array.isArray(value)) {
                                        handleFileChange(
                                          index,
                                          value[0] || null
                                        );
                                      }
                                      return value;
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />

                                  {/* Optional Preview if needed */}
                                  {typeof item.logoImage === 'string' && (
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={item.logoImage}
                                      />
                                    </div>
                                  )}
                                </FormItem>

                                <Tabs
                                  defaultValue="english"
                                  className="my-4 w-full"
                                >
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

                                  <TabsContent value="english">
                                    <CustomTextField
                                      name={`item.title.en.${index}`}
                                      label="Overview Title (English)"
                                      placeholder="Enter title in English"
                                      value={item.title.en}
                                      onChange={(e) =>
                                        handleItemsInputChange(
                                          index,
                                          'en',
                                          'title',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Overview Description (English)"
                                      value={item.description.en}
                                      onChange={(val) =>
                                        handleItemsInputChange(
                                          index,
                                          'en',
                                          'description',
                                          val
                                        )
                                      }
                                    />
                                  </TabsContent>

                                  <TabsContent value="hindi">
                                    <CustomTextField
                                      name={`item.title.hi.${index}`}
                                      label="Overview Title (Hindi)"
                                      placeholder="Enter title in Hindi"
                                      value={item.title.hi}
                                      onChange={(e) =>
                                        handleItemsInputChange(
                                          index,
                                          'hi',
                                          'title',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Overview Description (Hindi)"
                                      value={item.description.hi}
                                      onChange={(val) =>
                                        handleItemsInputChange(
                                          index,
                                          'hi',
                                          'description',
                                          val
                                        )
                                      }
                                    />
                                  </TabsContent>
                                </Tabs>
                              </div>
                            ))}

                            <div className="flex justify-center">
                              <Button
                                type="button"
                                onClick={addItem}
                                variant="outline"
                                className="flex items-center gap-2"
                              >
                                <Plus className="h-4 w-4" />
                                Add Overview Item
                              </Button>
                            </div>
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  {designState?.design3 && (
                    <>
                      {/* Heading Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>HEADING SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IAnnuallyOverview)?.design3
                                ?.headerSection?.active
                            }
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'design3.headerSection.active',
                                  checked
                                }
                              })
                            }
                            aria-label="Toggle Active Status"
                          />
                        </CardHeader>
                        {(cData as IAnnuallyOverview)?.design3?.headerSection
                          ?.active && (
                          <CardContent>
                            <form className="space-y-8">
                              <FormItem className="space-y-3">
                                <FormLabel>Heading Bottom Image</FormLabel>
                                <FileUploader
                                  value={
                                    design3HeaderBottomImage
                                      ? [design3HeaderBottomImage]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    setDesign3HeaderBottomImage(
                                      newFiles[0] || null
                                    );
                                    handleInputChange({
                                      target: {
                                        name: 'design3.headerSection.bottomImage',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />{' '}
                                <>
                                  {typeof (cData as IAnnuallyOverview)?.design3
                                    ?.headerSection?.bottomImage ===
                                    'string' && (
                                    <>
                                      <div className="max-h-48 space-y-4">
                                        <FileViewCard
                                          existingImageURL={
                                            (cData as IAnnuallyOverview)
                                              ?.design3?.headerSection
                                              ?.bottomImage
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
                                      name="design3.headerSection.title.en"
                                      label="Header Section Title English"
                                      value={
                                        (cData as IAnnuallyOverview)?.design3
                                          ?.headerSection?.title?.en || ''
                                      }
                                      onChange={(value: any) =>
                                        handleInputChange({
                                          target: {
                                            name: 'design3.headerSection.title.en',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                    <CustomTextField
                                      name="design3.headerSection.shortDescription.en"
                                      label="Header Short Description English"
                                      placeholder="Enter header short description english"
                                      value={
                                        (cData as IAnnuallyOverview)?.design3
                                          ?.headerSection?.shortDescription
                                          ?.en || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>

                                <TabsContent value="hindi">
                                  <div className="space-y-3">
                                    <CustomTextEditor
                                      name="design3.headerSection.title.hi"
                                      label="Header Section Title Hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design3
                                          ?.headerSection?.title?.hi || ''
                                      }
                                      onChange={(value: any) =>
                                        handleInputChange({
                                          target: {
                                            name: 'design3.headerSection.title.hi',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                    <CustomTextField
                                      name="design3.headerSection.shortDescription.hi"
                                      label="Header Short Description Hindi"
                                      placeholder="Enter header short description hindi"
                                      value={
                                        (cData as IAnnuallyOverview)?.design3
                                          ?.headerSection?.shortDescription
                                          ?.hi || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                </TabsContent>
                              </Tabs>
                            </form>
                          </CardContent>
                        )}
                      </Card>

                      {/* Background Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>BACKGROUND SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <RadioGroup
                              className="flex space-x-4"
                              value={
                                (cData as IAnnuallyOverview)?.design3
                                  ?.backgroundSection?.type || ''
                              }
                              onValueChange={(value: 'image' | 'color') =>
                                handleInputChange({
                                  target: {
                                    name: 'design3.backgroundSection.type',
                                    value: value
                                  }
                                })
                              }
                            >
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="image" />
                                <span>Image</span>
                              </label>
                              <label className="flex cursor-pointer items-center space-x-2">
                                <RadioGroupItem value="color" />
                                <span>Color</span>
                              </label>
                            </RadioGroup>
                            {(cData as IAnnuallyOverview)?.design3
                              ?.backgroundSection?.type === 'image' && (
                              <FormItem className="space-y-3">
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
                                        name: 'design3.backgroundSection.value',
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                                {typeof (cData as IAnnuallyOverview)?.design3
                                  ?.backgroundSection?.value === 'string' && (
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAnnuallyOverview)?.design3
                                          ?.backgroundSection?.value || ''
                                      }
                                    />
                                  </div>
                                )}
                              </FormItem>
                            )}
                            {(cData as IAnnuallyOverview)?.design3
                              ?.backgroundSection?.type === 'color' && (
                              <CustomTextField
                                name="design3.backgroundSection.value"
                                label="Background Color"
                                type="color"
                                value={
                                  (cData as IAnnuallyOverview)?.design3
                                    ?.backgroundSection?.value || ''
                                }
                                onChange={handleInputChange}
                              />
                            )}
                            <CustomTextField
                              name="design3.backgroundSection.scrollCSSId"
                              label="Scroll CSS ID"
                              value={
                                (cData as IAnnuallyOverview)?.design3
                                  ?.backgroundSection?.scrollCSSId
                              }
                              type="text"
                              onChange={handleInputChange}
                            />
                          </form>
                        </CardContent>
                      </Card>

                      {/* Overveiw List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>OVERVIEW SECTION</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            <div className="itmes-center flex gap-10">
                              <FormLabel className="text-sm font-normal">
                                Display Button
                              </FormLabel>
                              <Switch
                                className="!m-0"
                                checked={
                                  (cData as IAnnuallyOverview)?.design3
                                    ?.overviewSection?.buttonActive
                                }
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'design3.overviewSection.buttonActive',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                            </div>
                            {(cData as IAnnuallyOverview)?.design3
                              ?.overviewSection?.buttonActive && (
                              <>
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                  <CustomTextField
                                    name="design3.overviewSection.buttonLink"
                                    label="Button Link"
                                    value={
                                      (cData as IAnnuallyOverview)?.design3
                                        ?.overviewSection?.buttonLink || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomDropdown
                                    label="Button Alignment"
                                    name="design3.overviewSection.buttonAlignment"
                                    required={true}
                                    placeholder="Select Button Alignment Type"
                                    value={
                                      (cData as IAnnuallyOverview)?.design3
                                        ?.overviewSection?.buttonAlignment
                                    }
                                    defaultValue={
                                      (cData as IAnnuallyOverview)?.design3
                                        ?.overviewSection?.buttonAlignment || ''
                                    }
                                    data={[
                                      { _id: 'left', name: 'Left' },
                                      { _id: 'right', name: 'Right' },
                                      { _id: 'center', name: 'Center' }
                                    ]}
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'design3.overviewSection.buttonAlignment',
                                          value: value.value
                                        }
                                      })
                                    }
                                  />
                                  <CustomTextField
                                    name="design3.overviewSection.buttonLabelColor"
                                    label="Button Label Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design3
                                        ?.overviewSection?.buttonLabelColor ||
                                      ''
                                    }
                                    onChange={handleInputChange}
                                  />

                                  <CustomTextField
                                    name="design3.overviewSection.buttonBgColor"
                                    label="Button Background Color"
                                    type="color"
                                    value={
                                      (cData as IAnnuallyOverview)?.design3
                                        ?.overviewSection?.buttonBgColor || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <FormItem className="space-y-3">
                                  <FormLabel>Button Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      design3ButtonLogoImage
                                        ? [design3ButtonLogoImage]
                                        : []
                                    }
                                    onValueChange={(newFiles: any) => {
                                      setDesign3ButtonLogoImage(
                                        newFiles[0] || null
                                      );
                                      handleInputChange({
                                        target: {
                                          name: 'design3.overviewSection.buttonLogoImage',
                                          type: 'file',
                                          files: newFiles
                                        }
                                      });
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />{' '}
                                  <>
                                    {typeof (cData as IAnnuallyOverview)
                                      ?.design3?.overviewSection
                                      ?.buttonLogoImage === 'string' && (
                                      <>
                                        <div className="max-h-48 space-y-4">
                                          <FileViewCard
                                            existingImageURL={
                                              (cData as IAnnuallyOverview)
                                                ?.design3?.overviewSection
                                                ?.buttonLogoImage
                                            }
                                          />
                                        </div>
                                      </>
                                    )}
                                  </>
                                </FormItem>
                              </>
                            )}
                            <Tabs defaultValue="english" className="w-full">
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

                              <TabsContent value="english">
                                <CustomTextField
                                  name="design3.overviewSection.title.en"
                                  label="Overview Title (English)"
                                  placeholder="Enter title in English"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.title?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Overview Description (English)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.description?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design3.overviewSection.description.en',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                                <CustomTextField
                                  name="design3.overviewSection.buttonLabel.en"
                                  label="Button Label English"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.buttonLabel?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </TabsContent>

                              <TabsContent value="hindi">
                                <CustomTextField
                                  name="design3.overviewSection.title.hi"
                                  label="Overview Title (Hindi)"
                                  placeholder="Enter title in Hindi"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextEditor
                                  label="Overview Description (Hindi)"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.description?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'design3.overviewSection.description.hi',
                                        type: 'text',
                                        value: value
                                      }
                                    })
                                  }
                                />
                                <CustomTextField
                                  name="design3.overviewSection.buttonLabel.hi"
                                  label="Button Label Hindi"
                                  value={
                                    (cData as IAnnuallyOverview)?.design3
                                      ?.overviewSection?.buttonLabel?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </TabsContent>
                            </Tabs>
                          </form>
                        </CardContent>
                      </Card>

                      {/* Extra Detials List Section */}
                      <Card className="mx-auto mb-16 w-full">
                        <CardHeader className="flex flex-row items-center justify-center gap-10">
                          <CardTitle>EXTRA CARD LIST DETAILS SECTION</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IAnnuallyOverview)?.design3
                                ?.extraDetailListSection?.active
                            }
                            // onCheckedChange={handleToggle}
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'design3.extraDetailListSection.active',
                                  checked
                                }
                              })
                            }
                            aria-label="Toggle Active Status"
                          />
                        </CardHeader>
                        <CardContent>
                          <form className="space-y-8">
                            {/* // here i want the multiple plus minus button to add the logoImage and in the Tab same english hindi title desciption */}
                            {items?.map((item, index) => (
                              <div
                                key={index}
                                className="relative gap-5 rounded-md border p-4 shadow-sm"
                              >
                                {items.length > 1 && (
                                  <Button
                                    type="button"
                                    variant="destructive"
                                    size="icon"
                                    onClick={() => removeItem(index)}
                                    className="absolute right-2 top-2"
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </Button>
                                )}

                                <FormItem className="space-y-3">
                                  <FormLabel>Logo Image</FormLabel>
                                  <FileUploader
                                    value={
                                      item.logoImage ? [item.logoImage] : []
                                    }
                                    onValueChange={(value) => {
                                      if (Array.isArray(value)) {
                                        handleFileChange(
                                          index,
                                          value[0] || null
                                        );
                                      }
                                      return value;
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />

                                  {/* Optional Preview if needed */}
                                  {typeof item.logoImage === 'string' && (
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={item.logoImage}
                                      />
                                    </div>
                                  )}
                                </FormItem>

                                <Tabs
                                  defaultValue="english"
                                  className="my-4 w-full"
                                >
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

                                  <TabsContent value="english">
                                    <CustomTextField
                                      name={`item.title.en.${index}`}
                                      label="Overview Title (English)"
                                      placeholder="Enter title in English"
                                      value={item.title.en}
                                      onChange={(e) =>
                                        handleItemsInputChange(
                                          index,
                                          'en',
                                          'title',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Overview Description (English)"
                                      value={item.description.en}
                                      onChange={(val) =>
                                        handleItemsInputChange(
                                          index,
                                          'en',
                                          'description',
                                          val
                                        )
                                      }
                                    />
                                  </TabsContent>

                                  <TabsContent value="hindi">
                                    <CustomTextField
                                      name={`item.title.hi.${index}`}
                                      label="Overview Title (Hindi)"
                                      placeholder="Enter title in Hindi"
                                      value={item.title.hi}
                                      onChange={(e) =>
                                        handleItemsInputChange(
                                          index,
                                          'hi',
                                          'title',
                                          e.target.value
                                        )
                                      }
                                    />
                                    <CustomTextEditor
                                      label="Overview Description (Hindi)"
                                      value={item.description.hi}
                                      onChange={(val) =>
                                        handleItemsInputChange(
                                          index,
                                          'hi',
                                          'description',
                                          val
                                        )
                                      }
                                    />
                                  </TabsContent>
                                </Tabs>
                              </div>
                            ))}

                            {/* Add Button */}
                            <div className="flex justify-center">
                              <Button
                                type="button"
                                onClick={addItem}
                                variant="outline"
                                className="flex items-center gap-2"
                              >
                                <Plus className="h-4 w-4" />
                                Add Overview Item
                              </Button>
                            </div>
                          </form>
                        </CardContent>
                      </Card>
                    </>
                  )}

                  <CardFooter className="flex justify-center px-0 pb-4">
                    <Button
                      type="submit"
                      onClick={() => handleSubmit()}
                      disabled={addEditLoading || !selectedDesign}
                    >
                      {addEditLoading ? (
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

export default Page;
