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
import {
  addEditMainConfigPage,
  fetchMainConfigPage,
  IMainConfigPage,
  updateMainConfigPage
} from '@/redux/slices/yugrishi_pooja_center/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    mainPageConfigState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.poojaConfig);
  const [videoBannerImage, setVideoBannerImage] = React.useState<File | null>(
    null
  );
  const [onlinePoojaImage, setOnlinePoojaImage] = React.useState<File | null>(
    null
  );
  const [offlinePoojaImage, setOfflinePoojaImage] = React.useState<File | null>(
    null
  );

  const [seoImage, setSeoImage] = React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchMainConfigPage(null));
  }, []);

  const form = useForm({
    defaultValues: {}
  });

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateMainConfigPage({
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
    const requiredFields: (keyof IMainConfigPage)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IMainConfigPage)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IMainConfigPage]?: string } = {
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
      dispatch(addEditMainConfigPage(null)).then((response: any) => {
        if (!response?.error) {
          setVideoBannerImage(null);
          setOnlinePoojaImage(null);
          setOfflinePoojaImage(null);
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
            Main Config Page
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
                            value={(cData as IMainConfigPage)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={(cData as IMainConfigPage)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={
                              (cData as IMainConfigPage)?.metaKeyword || ''
                            }
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={
                                (cData as IMainConfigPage)?.customCode || ''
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
                              {typeof (cData as IMainConfigPage)?.seoImage ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IMainConfigPage)?.seoImage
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
                          YUGRISHI POOJA CONFIG PAGE (WEBSITE)
                        </CardTitle>
                      </CardHeader>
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
                              <CardTitle>
                                OVERVIEW-SECTION-WEB-ENGLISH
                              </CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.overviewSection.title.en"
                                  placeholder="Enter English Overview Title"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.title?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>

                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.overviewSection.shortDescription.en"
                                  label="Short Description"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.shortDescription?.en ||
                                    ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.overviewSection.shortDescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>

                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.overviewSection.fullDescription.en"
                                  label="Full Description"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.fullDescription?.en ||
                                    ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.overviewSection.fullDescription.en',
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
                              <CardTitle>OVERVIEW-SECTION-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.overviewSection.title.hi"
                                  placeholder="Enter Hindi Overview Title"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.title?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>

                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.overviewSection.shortDescription.hi"
                                  label="Short Description"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.shortDescription?.hi ||
                                    ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.overviewSection.shortDescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>

                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.overviewSection.fullDescription.hi"
                                  label="Full Description"
                                  value={
                                    (cData as IMainConfigPage)?.web
                                      ?.overviewSection?.fullDescription?.hi ||
                                    ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.overviewSection.fullDescription.hi',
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

                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>VIDEO-SECTION-WEB-ENGLISH</CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        {/* Video Banner Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Video Banner Image</FormLabel>
                          <FileUploader
                            value={videoBannerImage ? [videoBannerImage] : []}
                            onValueChange={(newFiles: any) => {
                              setVideoBannerImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.video_banner_image',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as IMainConfigPage)?.web?.web_images
                              ?.video_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IMainConfigPage)?.web
                                        ?.web_images?.video_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                      </div>

                      <CardContent>
                        <div className="space-y-1">
                          <Label htmlFor="name">Video Link</Label>
                          <Input
                            name="web.videoSection.video_link"
                            placeholder="Enter Video Link"
                            value={
                              (cData as IMainConfigPage)?.web?.videoSection
                                ?.video_link
                            }
                            onChange={handleInputChange}
                          />
                        </div>
                      </CardContent>

                      <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>POOJA-MODES-SECTION-WEB-ENGLISH</CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        {/* Video Banner Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Online Pooja Image</FormLabel>
                          <FileUploader
                            value={onlinePoojaImage ? [onlinePoojaImage] : []}
                            onValueChange={(newFiles: any) => {
                              setOnlinePoojaImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.online_pooja_image',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as IMainConfigPage)?.web?.web_images
                              ?.online_pooja_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IMainConfigPage)?.web
                                        ?.web_images?.online_pooja_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                      </div>

                      <div className="space-y-2 p-6 pt-0 ">
                        {/* Video Banner Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Offline Pooja Image</FormLabel>
                          <FileUploader
                            value={offlinePoojaImage ? [offlinePoojaImage] : []}
                            onValueChange={(newFiles: any) => {
                              setOfflinePoojaImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.offline_pooja_image',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as IMainConfigPage)?.web?.web_images
                              ?.offline_pooja_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IMainConfigPage)?.web
                                        ?.web_images?.offline_pooja_image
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
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>WEB-ENGLISH</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Main Title</Label>
                              <Input
                                name="web.poojaModelSection.mainTitle.en"
                                placeholder="Enter English Main Title "
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.mainTitle?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Online Pooja Title</Label>
                              <Input
                                name="web.poojaModelSection.onlinePoojaTitle.en"
                                placeholder="Enter English Online Pooja Title"
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.onlinePoojaTitle?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Offline Pooja Title</Label>
                              <Input
                                name="web.poojaModelSection.offlinePoojaTitle.en"
                                placeholder="Enter English Offline Pooja Title"
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.offlinePoojaTitle?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>WEB-HINDI</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Main Title</Label>
                              <Input
                                name="web.poojaModelSection.mainTitle.hi"
                                placeholder="Enter Hindi Main Title"
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.mainTitle?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Online Pooja Title</Label>
                              <Input
                                name="web.poojaModelSection.onlinePoojaTitle.hi"
                                placeholder="Enter Hindi Online Pooja Title"
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.onlinePoojaTitle?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Offline Pooja Title</Label>
                              <Input
                                name="web.poojaModelSection.offlinePoojaTitle.hi"
                                placeholder="Enter Hindi Offline Pooja Title"
                                value={
                                  (cData as IMainConfigPage)?.web
                                    ?.poojaModelSection?.offlinePoojaTitle?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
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
