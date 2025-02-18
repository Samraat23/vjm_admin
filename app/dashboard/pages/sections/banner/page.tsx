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
  addEditBannerPage,
  fetchBannerPage,
  IBanner,
  updateBannerPage
} from '@/redux/slices/pagesSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    bannerState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.pages);
  const [backgroundImage, setBackgroundImage] = React.useState<File | null>(
    null
  );
  const [meditationImage, setMeditationImage] = React.useState<File | null>(
    null
  );
  const [rightImage, setRightImage] = React.useState<File | null>(null);
  const [singleImage, setSingleImage] = React.useState<File | null>(null);
  const [maharajJiImage, setMaharajJIImage] = React.useState<File | null>(null);
  const [laptopImage, setLeptopImage] = React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchBannerPage(null));
  }, []);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('e-value', name, value);
    dispatch(
      updateBannerPage({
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
      dispatch(addEditBannerPage(null)).then((response: any) => {
        if (!response?.error) {
          setBackgroundImage(null);
          setMeditationImage(null);
          setRightImage(null);
          setSingleImage(null);
          setLeptopImage(null);
          setMaharajJIImage(null);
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
            Banner Section
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="web" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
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

                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>
                          BANNER SECTION'S DESKTOP (WEBSITE)
                        </CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        {/* Background Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Background Image</FormLabel>
                          <FileUploader
                            value={backgroundImage ? [backgroundImage] : []}
                            onValueChange={(newFiles: any) => {
                              setBackgroundImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.background_img',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.background_img === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images
                                        ?.background_img
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Meditaton Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Meditation Image (Web)</FormLabel>
                          <FileUploader
                            value={meditationImage ? [meditationImage] : []}
                            onValueChange={(newFiles: any) => {
                              setMeditationImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.meditation_img',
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
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.meditation_img === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images
                                        .meditation_img
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Right Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Right Image (Web)</FormLabel>
                          <FileUploader
                            value={rightImage ? [rightImage] : []}
                            onValueChange={(newFiles: any) => {
                              setRightImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.right_image',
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
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.right_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images
                                        .right_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Single Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Single Image</FormLabel>
                          <FileUploader
                            value={singleImage ? [singleImage] : []}
                            onValueChange={(newFiles: any) => {
                              setSingleImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.single_image',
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
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.single_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images
                                        .single_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Maharaj ji Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Maharaj Ji Image</FormLabel>
                          <FileUploader
                            value={maharajJiImage ? [maharajJiImage] : []}
                            onValueChange={(newFiles: any) => {
                              setMaharajJIImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.maharaj_ji_img',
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
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.maharaj_ji_img === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images
                                        .maharaj_ji_img
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Leptop Image */}
                        <FormItem className="space-y-3">
                          <FormLabel>Leptop Image</FormLabel>
                          <FileUploader
                            value={laptopImage ? [laptopImage] : []}
                            onValueChange={(newFiles: any) => {
                              setLeptopImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'web.web_images.laptop',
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
                            {typeof (cData as IBanner)?.web?.web_images
                              ?.laptop === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IBanner)?.web?.web_images.laptop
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
                              <CardTitle>BANNER-WEB-ENGLISH</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              {/* Title */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.title.en"
                                  placeholder="Enter your Title"
                                  value={(cData as IBanner)?.web?.title?.en}
                                  onChange={handleInputChange}
                                />
                              </div>

                              {/* Sub title */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Sub-Tilte</Label>
                                <Input
                                  name="web.sub_title.en"
                                  placeholder="Enter your Sub Title"
                                  value={(cData as IBanner)?.web?.sub_title?.en}
                                  onChange={handleInputChange}
                                />
                              </div>

                              {/*  */}

                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.description.en"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IBanner)?.web?.description?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Right Content</Label>
                                <Input
                                  name="web.right_content.en"
                                  placeholder="Enter Right Content"
                                  value={
                                    (cData as IBanner)?.web?.right_content?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Single Content</Label>
                                <Input
                                  name="web.single_content.en"
                                  placeholder="Enter your Single Content"
                                  value={
                                    (cData as IBanner)?.web?.single_content?.en
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Maharaj Ji Name</Label>
                                <Input
                                  name="web.mharaj_name.en"
                                  placeholder="Enter Mahara Ji Image"
                                  value={
                                    (cData as IBanner)?.web?.mharaj_name?.en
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
                              <CardTitle>BANNER-WEB-HINDI</CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-2">
                              {/* Title */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.title.hi"
                                  placeholder="Enter your Title"
                                  value={(cData as IBanner)?.web?.title?.hi}
                                  onChange={handleInputChange}
                                />
                              </div>

                              {/* Sub title */}
                              <div className="space-y-1">
                                <Label htmlFor="name">Sub-Tilte</Label>
                                <Input
                                  name="web.sub_title.hi"
                                  placeholder="Enter your Sub Title"
                                  value={(cData as IBanner)?.web?.sub_title?.hi}
                                  onChange={handleInputChange}
                                />
                              </div>

                              {/*  */}

                              <div className="space-y-1">
                                <Label htmlFor="name">Description</Label>
                                <Input
                                  name="web.description.hi"
                                  placeholder="Enter your Description"
                                  value={
                                    (cData as IBanner)?.web?.description?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Right Content</Label>
                                <Input
                                  name="web.right_content.hi"
                                  placeholder="Enter Right Content"
                                  value={
                                    (cData as IBanner)?.web?.right_content?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Single Content</Label>
                                <Input
                                  name="web.single_content.hi"
                                  placeholder="Enter your Single Content"
                                  value={
                                    (cData as IBanner)?.web?.single_content?.hi
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="name">Maharaj Ji Name</Label>
                                <Input
                                  name="web.mharaj_name.hi"
                                  placeholder="Enter Mahara Ji Image"
                                  value={
                                    (cData as IBanner)?.web?.mharaj_name?.hi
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

                      {/* <div className="space-y-2 p-6 pt-0 ">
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
                            {typeof (cData as IBanner)?.app
                              ?.app_images?.app_banner_image === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileCard
                                    existingImageURL={
                                      (cData as IBanner)?.app
                                        ?.app_images?.app_banner_image
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                      </div> */}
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
                                  //   value={
                                  //     (cData as IBanner)?.app
                                  //       ?.title?.en || ''
                                  //   }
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
                                  //   value={
                                  //     (cData as IBanner)?.app
                                  //       ?.description?.en || ''
                                  //   }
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
                                  //   value={
                                  //     (cData as IBanner)?.app
                                  //       ?.title?.hi || ''
                                  //   }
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
                                  //   value={
                                  //     (cData as IBanner)?.app
                                  //       ?.description?.hi || ''
                                  //   }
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
