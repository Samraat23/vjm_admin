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
import {
  addEditPublicationConfigPage,
  fetchPublicationConfigPage,
  IPublicationConfigPage,
  updatePublicationConfigPage
} from '@/redux/slices/publication/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    publicationPageConfigState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.publicationconfig);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [appBannerImage, setAppBannerImage] = React.useState<File | null>(null);
  const [card1Image, setCard1Image] = React.useState<File | null>(null);
  const [card2Image, setCard2Image] = React.useState<File | null>(null);
  const [card3Image, setCard3Image] = React.useState<File | null>(null);
  const [addImage, setAddImage] = React.useState<File | null>(null);
  const [maharajJiImage, setMaharajJIImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchPublicationConfigPage(null));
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
      updatePublicationConfigPage({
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
    const requiredFields: (keyof IPublicationConfigPage)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPublicationConfigPage)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPublicationConfigPage]?: string } = {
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
      dispatch(addEditPublicationConfigPage(null)).then((response: any) => {
        if (!response?.error) {
          setAppBannerImage(null);
          setMobBannerImage(null);
          setDeskBannerImage(null);
          setSeoImage(null);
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
            Publication Page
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
                            value={(cData as IPublicationConfigPage)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={
                              (cData as IPublicationConfigPage)?.metaDescription
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={
                              (cData as IPublicationConfigPage)?.metaKeyword ||
                              ''
                            }
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={
                                (cData as IPublicationConfigPage)?.customCode ||
                                ''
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
                              {typeof (cData as IPublicationConfigPage)
                                ?.seoImage === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IPublicationConfigPage)
                                          ?.seoImage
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
                        {/* Desk banner */}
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.desk_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images?.desk_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Mobile Banner */}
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.mob_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images.mob_banner_image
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

                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>DESKTOP-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              {/* <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.desk.title.en"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.desk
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
                                />
                              </div> */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.desk.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.desk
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
                                    (cData as IPublicationConfigPage)?.web?.desk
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
                              {/* <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.mob.title.en"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.mob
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
                                />
                              </div> */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.mob.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.mob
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
                                    (cData as IPublicationConfigPage)?.web?.mob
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
                                <CustomTextEditor
                                  name="web.desk.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.desk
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
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.desk.description.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.desk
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
                                <Label htmlFor="web.mob.title.hi">Title</Label>
                                <CustomTextEditor
                                  name="web.mob.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.mob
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
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.mob.description.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web?.mob
                                      ?.description?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>
                          </div>
                        </TabsContent>
                      </Tabs>

                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>Section 1 Card's</CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        {/* Card 1 Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Card 1 Image (Web)</FormLabel>
                          <FileUploader
                            value={card1Image ? [card1Image] : []}
                            onValueChange={(newFiles: any) => {
                              setCard1Image(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.card1_image',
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.card1_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images.card1_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Card 2 Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Card 2 Image (Web)</FormLabel>
                          <FileUploader
                            value={card2Image ? [card2Image] : []}
                            onValueChange={(newFiles: any) => {
                              setCard2Image(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.card2_image',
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.card2_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images.card2_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Crad 3 Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Card 3 Image (Web)</FormLabel>
                          <FileUploader
                            value={card3Image ? [card3Image] : []}
                            onValueChange={(newFiles: any) => {
                              setCard3Image(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.card3_image',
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.card3_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images.card3_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Maharaj Ji Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Maharaj Ji Image (Web)</FormLabel>
                          <FileUploader
                            value={maharajJiImage ? [maharajJiImage] : []}
                            onValueChange={(newFiles: any) => {
                              setMaharajJIImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.maharaj_ji_image',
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
                            {typeof (cData as IPublicationConfigPage)?.web
                              ?.web_images?.maharaj_ji_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.web
                                        ?.web_images.maharaj_ji_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Maharaj Ji Image */}
                        <FormItem className="space-y-3 py-4">
                          <div className="flex items-center justify-between">
                            <FormLabel>Advertisement Image (Web)</FormLabel>
                            <Switch
                              className="!m-0"
                              checked={
                                (cData as IPublicationConfigPage)?.web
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
                            value={addImage ? [addImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAddImage(newFiles[0] || null);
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

                          {typeof (cData as IPublicationConfigPage)?.web
                            ?.web_images?.advertisement_image === 'string' && (
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IPublicationConfigPage)?.web
                                    ?.web_images.advertisement_image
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
                            (cData as IPublicationConfigPage)?.web
                              ?.advertisement_link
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

                        <TabsContent value="English">
                          <div>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>Card-1-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card1.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card1?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card1.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card1?.shortDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>Card-2-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card2.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card2?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card2.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card2?.shortDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>Card-3-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card3.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card3?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card3.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card3?.shortDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>SECTION-2-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section2.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section2.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.shortDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Our Description</Label>
                                <Input
                                  name="web.section2.ourBookDescription.en"
                                  placeholder="Enter your Our Book Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.ourBookDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>SECTION-3-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section3.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section3?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section3.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section3?.shortDescription?.en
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
                              <CardTitle>Card-1-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-1">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card1.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card1?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card1.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card1?.shortDescription?.hi ||
                                    ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>Card-2-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card2.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card2?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card2.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card2?.shortDescription?.hi ||
                                    ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>Card-3-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-1">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section1.card3.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card3?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section1.card3.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section1?.card3?.shortDescription?.hi ||
                                    ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>SECTION-2-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-1">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section2.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section2.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.shortDescription?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Our Book Description
                                </Label>
                                <Input
                                  name="web.section2.ourBookDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section2?.ourBookDescription?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>SECTION-3-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-1">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.section3.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section3?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.section3.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IPublicationConfigPage)?.web
                                      ?.section3?.shortDescription?.hi || ''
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
                          <FormLabel>Application Banner Image</FormLabel>
                          <FileUploader
                            value={appBannerImage ? [appBannerImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAppBannerImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'app.app_images.app_banner_image',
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
                            {typeof (cData as IPublicationConfigPage)?.app
                              ?.app_images?.app_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IPublicationConfigPage)?.app
                                        ?.app_images?.app_banner_image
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
                                  name="app.title.en"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.app
                                      ?.title?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.title.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="app.description.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.app
                                      ?.description?.en || ''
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
                              <CardTitle>APPLICATION-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="app.title.hi">Title</Label>
                                <CustomTextEditor
                                  name="app.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.app
                                      ?.title?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.title.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="app.description.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPublicationConfigPage)?.app
                                      ?.description?.hi || ''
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
