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
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useState } from 'react';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import {
  addEditWisdomConfigPage,
  fetchWisdomConfigPage,
  IWisdomConfigPage,
  updateWisdomConfigPage
} from '@/redux/slices/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';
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
  const [appThumbNailImage, setAppThumbNailImage] = React.useState<File | null>(
    null
  );
  const [appExploreImage, setAppExploreImage] = React.useState<File | null>(
    null
  );
  const [appBookThumbnailImage, setAppBookThumbnailImage] =
    React.useState<File | null>(null);
  const [appQuotesImage, setAppQuotesImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [advertisementImage, setAdvertisementImage] =
    React.useState<File | null>(null);

  type ItemType = {
    app_explore_image: File | string | null;
    sequence: number | null;
    content_Type: string | null;
    sort: string | null;
    category: string | null;
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      app_explore_image: null,
      sequence: null, // Changed from "number" to null
      content_Type: null,
      sort: null,
      category: null
    }
  ]);
  React.useEffect(() => {
    // First typecast cData to prevent 'never[]' type issues
    const configData = cData as IWisdomConfigPage;

    // Then check if app exists and want_to_explore is an array
    if (
      configData?.app?.want_to_explore &&
      Array.isArray(configData.app.want_to_explore)
    ) {
      const normalizedItems = configData.app.want_to_explore.map((item) => ({
        app_explore_image: item.app_explore_image ?? null,
        sequence: item.sequence ?? null,
        content_Type: item.content_type ?? null,
        sort: item.sort ?? null,
        category: item.category ?? null
      }));

      setItems(normalizedItems);
    }
  }, [cData]);

  const addItem = () => {
    setItems([
      ...items,
      {
        app_explore_image: null,
        sequence: null,
        content_Type: null,
        sort: null,
        category: null
      }
    ]);
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  const handleItemChange = (index: number, field: string, value: any) => {
    const updatedItems = [...items];

    // Use lodash set or similar to handle nested paths
    const setNestedValue = (obj: any, path: string, value: any) => {
      const parts = path.split('.');
      let current = obj;

      for (let i = 0; i < parts.length - 1; i++) {
        if (!current[parts[i]]) current[parts[i]] = {};
        current = current[parts[i]];
      }

      current[parts[parts.length - 1]] = value;
      return obj;
    };

    setNestedValue(updatedItems[index], field, value);
    setItems(updatedItems);
  };

  useEffect(() => {
    dispatch(fetchWisdomConfigPage(null));
  }, []);

  const form = useForm({
    defaultValues: {
      name: '',
      slug: '',
      metaTitle: '',
      metaDescription: '',
      metaKeyword: '',
      bannerImage: '',
      logoImage: ''
    }
  });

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
          // setAppBannerImage(null);
          setAppThumbNailImage(null);
          setMobBannerImage(null);
          setDeskBannerImage(null);
          setAppExploreImage(null);
          setAppBookThumbnailImage(null);
          setSeoImage(null);
          setAppQuotesImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  console.log('wisdome data', cData);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Wisdom Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="seo" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="seo"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      GENERAL & SEO
                    </TabsTrigger>
                    <TabsTrigger
                      value="web"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      WEB
                    </TabsTrigger>
                    <TabsTrigger
                      value="app"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      APP
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          GENERAL & SEO DETAILS
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}

                          <CustomTextField
                            name="metaTitle"
                            // control={form.control}
                            label="Meta Title"
                            placeholder="Enter your Meta Title"
                            value={(cData as IWisdomConfigPage)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={
                              (cData as IWisdomConfigPage)?.metaDescription
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={
                              (cData as IWisdomConfigPage)?.metaKeyword || ''
                            }
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={
                                (cData as IWisdomConfigPage)?.customCode || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'customCode',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>

                          <FormItem className="space-y-3">
                            <FormLabel>SEO Image</FormLabel>
                            <FileUploader
                              value={seoImage ? [seoImage] : []}
                              onValueChange={(newFiles: any) => {
                                setSeoImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'seoImage',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IWisdomConfigPage)?.seoImage ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IWisdomConfigPage)?.seoImage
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
                  </TabsContent>

                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>
                          WISDOM PAGE CONFIG DESKTOP AND MOBILE (WEBSITE)
                        </CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        <FormItem className="space-y-3">
                          <FormLabel>Desktop Banner Image</FormLabel>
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
                            {typeof (cData as IWisdomConfigPage)?.web
                              ?.web_images?.desk_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.web
                                        ?.web_images?.desk_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3">
                          <FormLabel>Mobile Banner Image (Web)</FormLabel>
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
                            {typeof (cData as IWisdomConfigPage)?.web
                              ?.web_images?.mob_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.web
                                        ?.web_images.mob_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3 py-4">
                          <div className="flex items-center justify-between">
                            <FormLabel>Advertisement Image (Web)</FormLabel>
                            <Switch
                              className="!m-0"
                              checked={
                                (cData as IWisdomConfigPage)?.web
                                  ?.advertisement_status
                              }
                              onCheckedChange={(checked: any) =>
                                handleInputChange({
                                  target: {
                                    type: 'checkbox',
                                    name: 'web.advertisement_status',
                                    checked
                                  }
                                })
                              }
                              aria-label="Toggle Active Status"
                            />
                          </div>

                          <FileUploader
                            value={
                              advertisementImage ? [advertisementImage] : []
                            }
                            onValueChange={(newFiles: any) => {
                              setAdvertisementImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.advertisement_image',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />

                          {typeof (cData as IWisdomConfigPage)?.web?.web_images
                            ?.advertisement_image === 'string' && (
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IWisdomConfigPage)?.web?.web_images
                                    .advertisement_image
                                }
                              />
                            </div>
                          )}
                        </FormItem>

                        <Label htmlFor="name">Advertisement Link</Label>
                        <Input
                          name="web.advertisement_link"
                          placeholder="Enter your Advertisement Link"
                          value={
                            (cData as IWisdomConfigPage)?.web
                              ?.advertisement_link
                          }
                          onChange={handleInputChange}
                        />
                        <CardHeader className="flex flex-row items-center justify-center gap-2">
                          <CardTitle>WISDOM BANNER WEB STATUS</CardTitle>
                          <Switch
                            className="!m-0"
                            checked={
                              (cData as IWisdomConfigPage)?.web?.bannerStatus
                            }
                            // onCheckedChange={handleToggle}
                            onCheckedChange={(checked: any) =>
                              handleInputChange({
                                target: {
                                  type: 'checkbox',
                                  name: 'web.bannerStatus',
                                  checked
                                }
                              })
                            }
                            aria-label="Toggle Active Status"
                          />
                        </CardHeader>
                      </div>

                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2 p-0">
                          <TabsTrigger
                            value="English"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            English
                          </TabsTrigger>
                          <TabsTrigger
                            value="Hindi"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            Hindi
                          </TabsTrigger>
                        </TabsList>

                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>DESKTOP-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                {/* <CustomTextEditor
                                  name="web.desk.title.en"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.desk.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                /> */}
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.desk.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.desk.description.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.description?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>MOBILE-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                {/* <CustomTextEditor
                                  name="web.mob.title.en"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.mob.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                /> */}
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.mob.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.mob.description.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.description?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>DESKTOP-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                {/* <CustomTextEditor
                                  name="web.desk.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.desk.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                /> */}
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.desk.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.desk.description.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.desk
                                      ?.description?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>MOBILE-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                {/* <Label htmlFor="web.mob.title.hi">Title</Label> */}
                                {/* <CustomTextEditor
                                  name="web.mob.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.mob.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                /> */}
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.mob.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.title?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.mob.description.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.web?.mob
                                      ?.description?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="app">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle className="">
                          WISDOM PAGE CONFIG APPLICATION
                        </CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        <FormItem className="space-y-3">
                          <FormLabel>Thumbnail Image</FormLabel>
                          <FileUploader
                            value={appThumbNailImage ? [appThumbNailImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAppThumbNailImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'app.app_images.app_thumbnail_image',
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
                            {typeof (cData as IWisdomConfigPage)?.app
                              ?.app_images?.app_thumbnail_image ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.app
                                        ?.app_images?.app_thumbnail_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <Label htmlFor="name">Video Link</Label>
                        <Input
                          name="app.video_link"
                          placeholder="Enter your Advertisement Link"
                          value={
                            (cData as IWisdomConfigPage)?.app?.video?.video_link
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2 p-0">
                          <TabsTrigger
                            value="English"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            English
                          </TabsTrigger>
                          <TabsTrigger
                            value="Hindi"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            Hindi
                          </TabsTrigger>
                        </TabsList>

                        {/* English Content */}
                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>THUMBNAIL TITLE - ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.thumbnail.title.en"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.thumbnail
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.thumbnail.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>THUMBNAIL TITLE - HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.thumbnail.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.thumbnail
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.thumbnail.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </Card>

                    {/* want to explore section */}

                    <Card className="my-5">
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle className="text-xl">
                          WANT TO EXPLORE SECTION
                        </CardTitle>
                      </CardHeader>
                      <div>
                        {items?.map((item: any, index: number) => (
                          <div
                            key={index}
                            className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
                          >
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
                            <div>
                              <FormItem className="space-y-3 px-8">
                                <FormLabel>Explore Image</FormLabel>
                                <FileUploader
                                  value={
                                    item.app_explore_image
                                      ? [item.app_explore_image]
                                      : []
                                  }
                                  onValueChange={(newFiles: any) => {
                                    const fileValue = newFiles[0] || null;
                                    handleItemChange(
                                      index,
                                      'app_explore_image',
                                      fileValue
                                    );

                                    // Also update parent component state
                                    handleInputChange({
                                      target: {
                                        name: `app.want_to_explore[${index}].app_explore_image`,
                                        type: 'file',
                                        files: newFiles
                                      }
                                    });
                                  }}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                                {typeof item.app_explore_image === 'string' && (
                                  <div className="max-h-48 space-y-4">
                                    <FileCard
                                      existingImageURL={item.app_explore_image}
                                    />
                                  </div>
                                )}
                              </FormItem>
                            </div>
                            <div className="px-8 py-4">
                              <CustomTextField
                                name={`app.want_to_explore[${index}].sequence`}
                                label="Sequence"
                                placeholder="Enter your Sequence"
                                type="number"
                                value={item.sequence || ''}
                                onChange={(e) => {
                                  handleItemChange(
                                    index,
                                    'sequence',
                                    e.target.value
                                  );
                                  handleInputChange({
                                    target: {
                                      name: `app.want_to_explore[${index}].sequence`,
                                      value: e.target.value
                                    }
                                  });
                                }}
                              />
                            </div>
                            <div className="px-8 py-4">
                              <CustomDropdown
                                label="Content Type"
                                name={`app.want_to_explore[${index}].content_type`}
                                required={true}
                                placeholder="Select Content Type"
                                value={item.content_type || ''}
                                defaultValue={item.content_type || ''}
                                data={[
                                  { _id: 'article', name: 'ARTICLE' },
                                  { _id: 'video', name: 'VIDEO' },
                                  { _id: 'audio', name: 'AUDIO' },
                                  { _id: 'quotes', name: 'QUOTES' },
                                  { _id: 'jaago', name: 'JAAGO' },
                                  { _id: 'prayer', name: 'PRAYER' },
                                  { _id: 'podcast', name: 'PODCAST' }
                                ]}
                                onChange={(value) => {
                                  handleItemChange(
                                    index,
                                    'content_type',
                                    value.value
                                  );
                                  handleInputChange({
                                    target: {
                                      name: `app.want_to_explore[${index}].content_type`,
                                      value: value.value
                                    }
                                  });
                                }}
                              />
                            </div>

                            <div className="px-8 py-4">
                              <CustomDropdown
                                label="Sort"
                                name={`app.want_to_explore[${index}].sort`}
                                required={true}
                                placeholder="Sort"
                                value={item.sort || ''}
                                defaultValue={item.sort || ''}
                                data={[
                                  { _id: 'a to z', name: 'A to Z' },
                                  { _id: 'z to a', name: 'Z to A' },
                                  { _id: 'newest', name: 'NEWEST' },
                                  { _id: 'oldest', name: 'OLDEST' }
                                ]}
                                onChange={(value) => {
                                  handleItemChange(index, 'sort', value.value);
                                  handleInputChange({
                                    target: {
                                      name: `app.want_to_explore[${index}].sort`,
                                      value: value.value
                                    }
                                  });
                                }}
                              />
                            </div>

                            <div className="px-8 py-4">
                              <CustomTextField
                                name={`app.want_to_explore[${index}].category`}
                                label="Category"
                                placeholder="Enter Category"
                                value={item.category || ''}
                                onChange={(e) => {
                                  handleItemChange(
                                    index,
                                    'category',
                                    e.target.value
                                  );
                                  handleInputChange({
                                    target: {
                                      name: `app.want_to_explore[${index}].category`,
                                      value: e.target.value
                                    }
                                  });
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-center pb-4">
                        <Button
                          type="button"
                          onClick={addItem}
                          variant="outline"
                          className="flex items-center gap-2"
                        >
                          <Plus className="h-4 w-4" />
                          Add Explore Item
                        </Button>
                      </div>
                    </Card>

                    {/* book section */}
                    <Card className="my-5">
                      <CardHeader className="mx-4">
                        <CardTitle className="flex flex-row items-center justify-center gap-5">
                          BOOK SECTION
                        </CardTitle>
                      </CardHeader>
                      <div className="my-5">
                        <FormItem className="mx-8 ">
                          <FormLabel>Book Thumbnail Image</FormLabel>
                          <FileUploader
                            value={
                              appBookThumbnailImage
                                ? [appBookThumbnailImage]
                                : []
                            }
                            onValueChange={(newFiles: any) => {
                              setAppBookThumbnailImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'app.app_images.app_book_image',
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
                            {typeof (cData as IWisdomConfigPage)?.app
                              ?.app_images?.app_book_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.app
                                        ?.app_images?.app_book_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                      </div>
                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2 p-0">
                          <TabsTrigger
                            value="English"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            English
                          </TabsTrigger>
                          <TabsTrigger
                            value="Hindi"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            Hindi
                          </TabsTrigger>
                        </TabsList>

                        {/* English Content */}
                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APPLICATION-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.book.title.en"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.book
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.book.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APPLICATION-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.book.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.book
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.book.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </Card>
                    {/* quotes section */}
                    <Card className="my-5">
                      <CardHeader className="mx-4 flex flex-row items-center justify-center gap-5">
                        <CardTitle>QUOTES SECTION</CardTitle>
                      </CardHeader>
                      <div className="my-5">
                        <FormItem className="mx-8 ">
                          <FormLabel>Quotes Image</FormLabel>
                          <FileUploader
                            value={appQuotesImage ? [appQuotesImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAppQuotesImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'app.app_images.app_quotes_image',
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
                            {typeof (cData as IWisdomConfigPage)?.app
                              ?.app_images?.app_quotes_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.app
                                        ?.app_images?.app_quotes_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                      </div>
                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2 p-0">
                          <TabsTrigger
                            value="English"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            English
                          </TabsTrigger>
                          <TabsTrigger
                            value="Hindi"
                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                          >
                            Hindi
                          </TabsTrigger>
                        </TabsList>

                        {/* English Content */}
                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APPLICATION-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.quotes.title.en"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.quotes
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.quotes.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APPLICATION-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.quotes.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IWisdomConfigPage)?.app?.quotes
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.quotes.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>
                </Tabs>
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
