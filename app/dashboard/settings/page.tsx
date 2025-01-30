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
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  addEditWisdomConfigPrayer,
  fetchWisdomConfigPrayer,
  IPrayerConfigPage,
  updateWisdomConfigPrayer
} from '@/redux/slices/configSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';
const Page = () => {
  const dispatch = useAppDispatch();
  const {
    wisdomPrayerConfigState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.config);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [appBannerImage, setAppBannerImage] = React.useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchWisdomConfigPrayer(null));
  }, []);
  console.log('The cData value is:', cData);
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
      updateWisdomConfigPrayer({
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
    const requiredFields: (keyof IPrayerConfigPage)[] = [
      'title',
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPrayerConfigPage)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPrayerConfigPage]?: string } = {
        title: 'title',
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
      dispatch(addEditWisdomConfigPrayer(null)).then((response: any) => {
        if (!response?.error) {
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  console.log('The bannerImage type value is:', cData);

  return (
    <PageContainer scrollable>
      {/* <Card className="mx-auto mb-16 w-full"> */}
      {/* <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Prayer Page
          </CardTitle>
        </CardHeader> */}
      <CardContent>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(handleSubmit)}
            className="space-y-8"
          >
            <div className="flex items-center space-x-2">
              <Card className="mx-auto mb-16 w-full">
                <CardHeader>
                  <CardTitle className="text-left text-lg font-bold">
                    SETTING DETAILS
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-8">
                    {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                    <CustomTextField
                      name="main_logo_link"
                      // control={form.control}
                      label="Main Logo Link"
                      placeholder="Enter your Link"
                      // value={(cData as IPrayerConfigPage)?.title}
                      onChange={handleInputChange}
                    />

                    <FormItem className="space-y-3">
                      <FormLabel>Main Logo Image</FormLabel>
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
                        {typeof (cData as IPrayerConfigPage)?.web?.web_images
                          ?.desk_banner_image === 'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IPrayerConfigPage)?.web?.web_images
                                    ?.desk_banner_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>
                    <CustomTextField
                      name="metaTitle"
                      // control={form.control}
                      label="Meta Title"
                      placeholder="Enter your Meta Title"
                      value={(cData as IPrayerConfigPage)?.metaTitle}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="metaDescription"
                      // control={form.control}
                      label="Meta Description"
                      placeholder="Enter your Meta Description"
                      value={(cData as IPrayerConfigPage)?.metaDescription}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="metaKeyword"
                      // control={form.control}
                      label="Meta keywords"
                      placeholder="Enter your Meta Keywords"
                      value={(cData as IPrayerConfigPage)?.metaKeyword || ''}
                      onChange={handleInputChange}
                    />
                    {/* </div> */}
                  </form>
                </CardContent>
              </Card>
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
      {/* </Card> */}
    </PageContainer>
  );
};

export default Page;
