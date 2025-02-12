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
import CustomTextField from '@/utils/CustomTextField';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addEditSettingPage,
  fetchSetting,
  ISetting,
  setSetting
} from '@/redux/slices/settingSlice';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Label } from '@/components/ui/label';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    settingState: { loading, data: cData }
  } = useAppSelector((state) => state.settings);

  const [darkLogo, setDarkLogo] = useState<File | null>(null);
  const [lightLogo, setLightLogo] = useState<File | null>(null);
  const [favIcon, setFavIcon] = useState<File | null>(null);

  useEffect(() => {
    if (!cData) {
      dispatch(fetchSetting(null));
    }
  }, [dispatch, cData]);

  const form = useForm({
    defaultValues: {
      copyright: cData?.general?.copyright || '',
      play_store_link: cData?.app?.play_store_link || '',
      app_store_link: cData?.app?.app_store_link || '',
      facebook: cData?.social_links?.facebook || '',
      instagram: cData?.social_links?.instagram || '',
      youtube: cData?.social_links?.youtube || '',
      x: cData?.social_links?.x || ''
    }
  });

  // useEffect(() => {
  //     dispatch(fetchSetting(null));
  //   }, [dispatch, ]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      setSetting({
        ...cData,
        [name]:
          type === 'file' ? files[0] : type === 'checkbox' ? checked : value
      })
    );
  };

  const handleSubmit = () => {
    if (!cData) {
      toast.error('Please fill in the required fields.');
      return;
    }

    dispatch(addEditSettingPage(null)).then((response: any) => {
      if (!response?.error) {
        toast.success(response?.payload?.message);
      } else {
        toast.error(response.payload);
      }
    });
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            General Setting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="gen" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="gen"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      BASIC
                    </TabsTrigger>
                    <TabsTrigger
                      value="web"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      APP's
                    </TabsTrigger>
                    <TabsTrigger
                      value="app"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      SOCIAL LINKS
                    </TabsTrigger>
                    <TabsTrigger
                      value="seo"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      SEO
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="gen">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>BASIC LOGO / IMAGES</CardTitle>
                      </CardHeader>

                      <div className="space-y-2 p-6 pt-0 ">
                        <FormItem className="space-y-3">
                          <FormLabel>Dark Logo</FormLabel>
                          <FileUploader
                            value={darkLogo ? [darkLogo] : []}
                            onValueChange={(newFiles: any) => {
                              setDarkLogo(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'dark_logo',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.general?.dark_logo ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.general
                                        ?.dark_logo as unknown as string
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3">
                          <FormLabel>Light Logo </FormLabel>
                          <FileUploader
                            value={lightLogo ? [lightLogo] : []}
                            onValueChange={(newFiles: any) => {
                              setLightLogo(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'light_logo',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            // onUpload={handleInputChange}
                            accept={{ 'image/*': [] }}
                            maxFiles={2}
                            maxSize={1024 * 1024 * 2}
                            // multiple
                          />
                          <>
                            {typeof (cData as ISetting)?.general?.light_logo ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.general
                                        ?.light_logo as unknown as string
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        <FormItem className="space-y-3">
                          <FormLabel>Fav Icon</FormLabel>
                          <FileUploader
                            value={favIcon ? [favIcon] : []}
                            onValueChange={(newFiles: any) => {
                              setFavIcon(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'fav_icon',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.general?.fav_icon ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.general
                                        ?.fav_icon as unknown as string
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>
                        {/* <CustomTextField
                          name="copyright"
                          // control={form.control}
                          label="Copyright Link"
                          placeholder="Enter your Link"
                          value={
                            (cData as ISetting)?.general
                              ?.copyright as unknown as string
                          }
                          onChange={handleInputChange}
                        /> */}
                        <Label htmlFor="name">Name</Label>
                        <Input
                          name="general.copyright"
                          placeholder="Enter your Tag Name"
                          value={(cData as ISetting)?.general?.copyright}
                          onChange={handleInputChange}
                        />
                      </div>
                    </Card>
                  </TabsContent>

                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          APP's LINKS
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <CustomTextField
                            name="play_store_link"
                            // control={form.control}
                            label="Play Store Link"
                            placeholder="Enter your Link"
                            value={(cData as ISetting)?.app?.play_store_link}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="app_store_link"
                            // control={form.control}
                            label="App Store Link"
                            placeholder="Enter your Link"
                            value={(cData as ISetting)?.app?.app_store_link}
                            onChange={handleInputChange}
                          />
                          {/* </div> */}
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="app">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          SOCIAL's LINKS
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <CustomTextField
                            name="facebook"
                            // control={form.control}
                            label="Facebook Link"
                            placeholder="Enter your Link"
                            value={(cData as ISetting)?.social_links?.facebook}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="instagram"
                            // control={form.control}
                            label="Instagram"
                            placeholder="Enter your Link"
                            value={(cData as ISetting)?.social_links?.instagram}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="youtube"
                            // control={form.control}
                            label="Youtube Link"
                            placeholder="Enter your Title"
                            value={(cData as ISetting)?.social_links?.youtube}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="x"
                            // control={form.control}
                            label="X Link"
                            placeholder="Enter your Meta Title"
                            value={(cData as ISetting)?.social_links?.x}
                            onChange={handleInputChange}
                          />
                          {/* </div> */}
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          SEO
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <CustomTextField
                            // name="Meta"
                            // control={form.control}
                            label="Mera Title"
                            placeholder="Enter your Meta Title"
                            // value={(cData as ISetting)?.social_links?.facebook}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            // name="Meta"
                            // control={form.control}
                            label="Mera Description"
                            placeholder="Enter your Meta Description"
                            // value={(cData as ISetting)?.social_links?.facebook}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            // name="Meta"
                            // control={form.control}
                            label="Mera Keyword"
                            placeholder="Enter your Meta Keyword"
                            // value={(cData as ISetting)?.social_links?.facebook}
                            onChange={handleInputChange}
                          />
                          <FormItem className="space-y-3">
                            <FormLabel>Add Images</FormLabel>
                            <FileUploader
                              // value={favIcon ? [favIcon] : []}
                              onValueChange={(newFiles: any) => {
                                // setFavIcon(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'fav_icon',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            {/* <>
                            {typeof (cData as ISetting)?.general?.fav_icon ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.general
                                        ?.fav_icon as unknown as string
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </> */}
                          </FormItem>

                          {/* </div> */}
                        </form>
                      </CardContent>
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
