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
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  addEditPublicationConfigJeevanSanchetna,
  fetchJeevanSanchetna,
  IJeevanSanchetnaConfigPage,
  updateJeevanSanchetna
} from '@/redux/slices/publication/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { cornersOfRectangle } from '@dnd-kit/core/dist/utilities/algorithms/helpers';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    jeevanSanchetnaConfigState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.publicationconfig);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [appBannerImage, setAppBannerImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [addImage, setAddImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [appThumbnailImage, setAppThumbnailImage] = React.useState<File | null>(
    null
  );

  useEffect(() => {
    dispatch(fetchJeevanSanchetna(null));
  }, []);
  const form = useForm({
    defaultValues: {
      title: '',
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
      updateJeevanSanchetna({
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
    const requiredFields: (keyof IJeevanSanchetnaConfigPage)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IJeevanSanchetnaConfigPage)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: {
        [key in keyof IJeevanSanchetnaConfigPage]?: string;
      } = {
        metaTitle: 'metaTitle',
        metaDescription: 'metaDescription',
        metaKeyword: 'metaKeyword'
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
      dispatch(addEditPublicationConfigJeevanSanchetna(null)).then(
        (response: any) => {
          if (!response?.error) {
            setAppBannerImage(null);
            setMobBannerImage(null);
            setDeskBannerImage(null);
            setSeoImage(null);
            toast.success(response?.payload?.message);
          } else {
            toast.error(response.payload);
          }
        }
      );
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            JeevanSanchetna Page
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
                          {/* <CustomTextField
                            name="title"
                            // control={form.control}
                            label="Title"
                            placeholder="Enter your Title"
                            value={(cData as IJeevanSanchetnaConfigPage)?.title}
                            onChange={handleInputChange}
                          /> */}
                          <CustomTextField
                            name="metaTitle"
                            // control={form.control}
                            label="Meta Title"
                            placeholder="Enter your Meta Title"
                            value={
                              (cData as IJeevanSanchetnaConfigPage)?.metaTitle
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={
                              (cData as IJeevanSanchetnaConfigPage)
                                ?.metaDescription
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={
                              (cData as IJeevanSanchetnaConfigPage)
                                ?.metaKeyword || ''
                            }
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={
                                (cData as IJeevanSanchetnaConfigPage)
                                  ?.customCode || ''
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
                              {typeof (cData as IJeevanSanchetnaConfigPage)
                                ?.seoImage === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IJeevanSanchetnaConfigPage)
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
                          JeevanSanchetna PAGE CONFIG DESKTOP AND MOBILE
                          (WEBSITE)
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
                            {typeof (cData as IJeevanSanchetnaConfigPage)?.web
                              ?.web_images?.desk_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IJeevanSanchetnaConfigPage)?.web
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
                            {typeof (cData as IJeevanSanchetnaConfigPage)?.web
                              ?.web_images?.mob_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IJeevanSanchetnaConfigPage)?.web
                                        ?.web_images.mob_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3">
                          <FormLabel>Thumbnail Image (Web)</FormLabel>
                          <FileUploader
                            value={thumbnailImage ? [thumbnailImage] : []}
                            onValueChange={(newFiles: any) => {
                              setThumbnailImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.thumbnail_image',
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
                            {typeof (cData as IJeevanSanchetnaConfigPage)?.web
                              ?.web_images?.thumbnail_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IJeevanSanchetnaConfigPage)?.web
                                        ?.web_images.thumbnail_image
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
                                (cData as IJeevanSanchetnaConfigPage)?.web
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

                          {typeof (cData as IJeevanSanchetnaConfigPage)?.web
                            ?.web_images?.advertisement_image === 'string' && (
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IJeevanSanchetnaConfigPage)?.web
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
                            (cData as IJeevanSanchetnaConfigPage)?.web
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
                              <CardTitle>DESKTOP-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              {/* <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.desk.title.en"
                                  label="Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web?.desk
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.title?.en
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.description?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              {/* <div className="space-y-1">
                                <Label htmlFor="name">Full Description</Label>
                                <Input
                                  name="web.desk.fulldescription.en"
                                  placeholder="Enter your full Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web?.desk
                                      ?.fulldescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div> */}

                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.desk.fulldescription.en"
                                  label="Full Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.fulldescription?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.desk.fulldescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Config Card Description
                                </Label>
                                <Input
                                  name="web.desk.configCardDescription.en"
                                  placeholder="Enter Config Card Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.configCardDescription?.en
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web?.mob?.title
                                      ?.en || ''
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.mob.description.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.description?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Config Card Description
                                </Label>
                                <Input
                                  name="web.mob.configCardDescription.en"
                                  placeholder="Enter your Config Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.configCardDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                {/* <Label htmlFor="name">Full Description</Label>
                                <Input
                                  name="web.mob.fulldescription.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web?.mob
                                      ?.fulldescription?.en
                                  }
                                  onChange={handleInputChange}
                                /> */}
                                <CustomTextEditor
                                  name="web.mob.fulldescription.en"
                                  label="Full Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.fulldescription?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.mob.fulldescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>CONTECT-INFO-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.contactUs.shortDescription.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.shortDescription?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Address</Label>
                                <Input
                                  name="web.contactUs.address.en"
                                  placeholder="Enter your Address"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.address?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Contect Number</Label>
                                <Input
                                  name="web.contactUs.contact"
                                  placeholder="Enter your Contect Info"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.contact
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Email</Label>
                                <Input
                                  name="web.contactUs.eMail"
                                  placeholder="Enter your E-Mail"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.eMail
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
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.desk.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.title?.hi || ''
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.description?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Config Card Description
                                </Label>
                                <Input
                                  name="web.desk.configCardDescription.hi"
                                  placeholder="Enter your Config Card Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.configCardDescription?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.desk.fulldescription.hi"
                                  label="Full Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.desk?.fulldescription?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.desk.fulldescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>MOBILE-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.mob.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.title?.hi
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
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.description?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Config Card Description
                                </Label>
                                <Input
                                  name="web.mob.configCardDescription.hi"
                                  placeholder="Enter your Config Card Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.configCardDescription?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.mob.fulldescription.hi"
                                  label="Full Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.mob?.fulldescription?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.mob.fulldescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                            </CardContent>

                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>CONTECT-INFO-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.contactUs.shortDescription.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.shortDescription?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Address</Label>
                                <Input
                                  name="web.contactUs.address.hi"
                                  placeholder="Enter your Address"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.web
                                      ?.contactUs?.address?.hi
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
                          JeevanSanchetna PAGE CONFIG APPLICATION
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
                            {typeof (cData as IJeevanSanchetnaConfigPage)?.app
                              ?.app_images?.app_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IJeevanSanchetnaConfigPage)?.app
                                        ?.app_images?.app_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3">
                          <FormLabel>Application Thumbnail Image</FormLabel>
                          <FileUploader
                            value={appThumbnailImage ? [appThumbnailImage] : []}
                            onValueChange={(newFiles: any) => {
                              setAppThumbnailImage(newFiles[0] || null);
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
                            {typeof (cData as IJeevanSanchetnaConfigPage)?.app
                              ?.app_images?.app_thumbnail_image ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IJeevanSanchetnaConfigPage)?.app
                                        ?.app_images?.app_thumbnail_image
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
                                    (cData as IJeevanSanchetnaConfigPage)?.app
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
                                    (cData as IJeevanSanchetnaConfigPage)?.app
                                      ?.description?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">
                                  Config Card Description
                                </Label>
                                <Input
                                  name="app.configCardDescription.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.app
                                      ?.configCardDescription?.en || ''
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
                                <CustomTextEditor
                                  name="app.title.hi"
                                  label="Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.app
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
                                    (cData as IJeevanSanchetnaConfigPage)?.app
                                      ?.description?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Config Description</Label>
                                <Input
                                  name="app.configCardDescription.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IJeevanSanchetnaConfigPage)?.app
                                      ?.configCardDescription?.hi || ''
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
