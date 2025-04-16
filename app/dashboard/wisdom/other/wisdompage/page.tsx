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
  addEditWisdomConfigPage,
  fetchWisdomConfigPage,
  IWisdomConfigPage,
  updateWisdomConfigPage
} from '@/redux/slices/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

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
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [advertisementImage, setAdvertisementImage] =
    React.useState<File | null>(null);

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
                              name="customCode_Header"
                              label="Custom Code (Header)"
                              value={
                                (cData as IWisdomConfigPage)
                                  ?.customCode_Header || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'customCode_Header',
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
                                    name: 'seo_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IWisdomConfigPage)
                                ?.seo_image === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IWisdomConfigPage)?.seo_image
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
                            {typeof (cData as IWisdomConfigPage)?.app
                              ?.app_images?.app_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IWisdomConfigPage)?.app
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
                                    (cData as IWisdomConfigPage)?.app?.title
                                      ?.en || ''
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
                                    (cData as IWisdomConfigPage)?.app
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
                                    (cData as IWisdomConfigPage)?.app?.title
                                      ?.hi || ''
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
                                    (cData as IWisdomConfigPage)?.app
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
