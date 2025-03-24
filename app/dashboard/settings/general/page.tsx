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
  setSetting,
  updateSetting
} from '@/redux/slices/settingSlice';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Label } from '@/components/ui/label';
import { Loader2 } from 'lucide-react';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    settingState: { addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.settings);

  const [darkLogo, setDarkLogo] = useState<File | null>(null);
  const [lightLogo, setLightLogo] = useState<File | null>(null);
  const [favIcon, setFavIcon] = useState<File | null>(null);
  const [addImage, setAddImage] = useState<File | null>(null);
  const [donationImage, setDonationImage] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchSetting(null));
  }, []);

  const form = useForm({
    defaultValues: {
      metaTitle: '',
      metaDescription: '',
      metaKeyword: ''
    }
  });

  // useEffect(() => {
  //     dispatch(fetchSetting(null));
  //   }, [dispatch, ]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSetting({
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
    if (!cData) {
      toast.error('Please fill in the required fields.');
      return;
    }

    dispatch(addEditSettingPage(null)).then((response: any) => {
      console.log('The response value is:', response);
      if (!response?.error) {
        setAddImage(null);
        setFavIcon(null);
        setLightLogo(null);
        setDarkLogo(null);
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
                        {/* Dark Logo */}
                        <FormItem className="space-y-3">
                          <FormLabel>Dark Logo</FormLabel>
                          <FileUploader
                            value={darkLogo ? [darkLogo] : []}
                            onValueChange={(newFiles: any) => {
                              setDarkLogo(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'img.dark_logo',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.img?.dark_logo ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.img?.dark_logo
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Light Logo */}
                        <FormItem className="space-y-3">
                          <FormLabel>Light Logo</FormLabel>
                          <FileUploader
                            value={lightLogo ? [lightLogo] : []}
                            onValueChange={(newFiles: any) => {
                              setLightLogo(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'img.light_logo',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.img?.light_logo ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.img?.light_logo
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Fav Icon */}
                        <FormItem className="space-y-3">
                          <FormLabel>Fav Icon</FormLabel>
                          <FileUploader
                            value={favIcon ? [favIcon] : []}
                            onValueChange={(newFiles: any) => {
                              setFavIcon(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'img.fav_icon',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.img?.fav_icon ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.img?.fav_icon
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        {/* Fav Icon */}
                        <FormItem className="space-y-3">
                          <FormLabel>Donation Image</FormLabel>
                          <FileUploader
                            value={donationImage ? [donationImage] : []}
                            onValueChange={(newFiles: any) => {
                              setDonationImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'img.donation',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as ISetting)?.img?.donation ===
                              'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as ISetting)?.img?.donation
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
                        </FormItem>

                        <Label htmlFor="name">Copyright</Label>
                        <Input
                          name="general.copyright"
                          placeholder="Enter Copyright Link "
                          value={(cData as ISetting)?.general?.copyright}
                          onChange={handleInputChange}
                        />
                      </div>

                      <CardContent className="space-y-2">
                        <div className="space-y-1">
                          <Label htmlFor="name">Contect</Label>
                          <Input
                            name="contactUs.contact"
                            placeholder="Enter your Contact"
                            value={(cData as ISetting)?.contactUs?.contact}
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="name">E-Mail</Label>
                          <Input
                            name="contactUs.eMail"
                            placeholder="Enter your E-Mail"
                            value={(cData as ISetting)?.contactUs?.eMail}
                            onChange={handleInputChange}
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
                            name="contactUs.shortDescription.en"
                            placeholder="Enter your Description"
                            value={
                              (cData as ISetting)?.contactUs?.shortDescription
                                ?.en
                            }
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="name">Address</Label>
                          <Input
                            name="contactUs.address.en"
                            placeholder="Enter your Address"
                            value={(cData as ISetting)?.contactUs?.address?.en}
                            onChange={handleInputChange}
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
                            name="contactUs.shortDescription.hi"
                            placeholder="Enter your Description"
                            value={
                              (cData as ISetting)?.contactUs?.shortDescription
                                ?.hi
                            }
                            onChange={handleInputChange}
                          />
                        </div>
                        <div className="space-y-1">
                          <Label htmlFor="name">Address</Label>
                          <Input
                            name="contactUs.address.hi"
                            placeholder="Enter your Address"
                            value={(cData as ISetting)?.contactUs?.address?.hi}
                            onChange={handleInputChange}
                          />
                        </div>
                      </CardContent>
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
                        <div className="space-y-1">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <Label htmlFor="name">Play Store Link</Label>
                          <Input
                            name="app.play_store_link"
                            placeholder="Enter Play Store Link "
                            value={(cData as ISetting)?.app?.play_store_link}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">App Store Link</Label>
                          <Input
                            name="app.app_store_link"
                            placeholder="Enter App Store Link "
                            value={(cData as ISetting)?.app?.app_store_link}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">Spotify Link</Label>
                          <Input
                            name="app.spotify_link"
                            placeholder="Enter Spotify Link "
                            value={(cData as ISetting)?.app?.spotify_link}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name"> Soundcloud Link</Label>
                          <Input
                            name="app.soundcloud_link"
                            placeholder="Enter App Soundcloud Link "
                            value={(cData as ISetting)?.app?.soundcloud_link}
                            onChange={handleInputChange}
                          />

                          {/* </div> */}
                        </div>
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
                        <div className="space-y-1">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <Label htmlFor="name">Facebook Link</Label>
                          <Input
                            name="social_links.facebook"
                            placeholder="Enter Facebook URL Link "
                            value={(cData as ISetting)?.social_links?.facebook}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">Instagran Link</Label>
                          <Input
                            name="social_links.instagram"
                            placeholder="Enter Instagran URL Link "
                            value={(cData as ISetting)?.social_links?.instagram}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">Youtube Link</Label>
                          <Input
                            name="social_links.youtube"
                            placeholder="Enter youtube URL Link "
                            value={(cData as ISetting)?.social_links?.youtube}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">x Link</Label>
                          <Input
                            name="social_links.x"
                            placeholder="Enter x URL Link "
                            value={(cData as ISetting)?.social_links?.x}
                            onChange={handleInputChange}
                          />
                          {/* </div> */}
                        </div>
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
                        <div className="space-y-1">
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <Label htmlFor="name">Meta Title</Label>
                          <Input
                            name="seo.metaTitle"
                            placeholder="Enter Meta Title "
                            value={(cData as ISetting)?.seo?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">Meta Description</Label>
                          <Input
                            name="seo.metaDescription"
                            placeholder="Enter Meta Description "
                            value={(cData as ISetting)?.seo?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <Label htmlFor="name">Meta </Label>
                          <Input
                            name="seo.metaKeyword"
                            placeholder="Enter Meta Keyword"
                            value={(cData as ISetting)?.seo?.metaKeyword}
                            onChange={handleInputChange}
                          />
                          <FormItem className="space-y-3">
                            <FormLabel>Add Images</FormLabel>
                            <FileUploader
                              value={addImage ? [addImage] : []}
                              onValueChange={(newFiles: any) => {
                                setAddImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'img.advertisement_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as ISetting)?.img
                                ?.advertisement_image === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as ISetting)?.img
                                          ?.advertisement_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          {/* </div> */}
                        </div>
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
          <Button
            type="submit"
            onClick={() => handleSubmit()}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submit...
              </>
            ) : (
              'Submit'
            )}
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
};

export default Page;
