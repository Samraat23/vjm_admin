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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import {
  addEditAuthor,
  fetchAuthor,
  IAuthor
} from '@/redux/slices/authorSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    authorState: { data: cData }
  } = useAppSelector((state) => state.author);

  const [deskBannerImage, setDeskBannerImage] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchAuthor(null));
  }, [dispatch]);

  const form = useForm({
    defaultValues: {
      name_en: '',
      name_hi: '',
      slug_en: '',
      slug_hi: '',
      description_en: '',
      description_hi: '',
      bannerImage: ''
    }
  });

  useEffect(() => {
    if (cData) {
      form.reset({
        name_en: cData?.name?.en || '',
        name_hi: cData?.name?.hi || '',
        slug_en: cData?.slug?.en || '',
        slug_hi: cData?.slug?.hi || '',
        description_en: cData?.description?.en || '',
        description_hi: cData?.description?.hi || ''
      });
    }
  }, [cData, form]);

  const handleSubmit = (data: any) => {
    if (!data.name_en || !data.name_hi || !data.slug_en || !data.slug_hi) {
      toast.error('Please fill all required fields.');
      return;
    }

    const authorData: IAuthor = {
      name: {
        en: data.name_en,
        hi: data.name_hi
      },
      slug: {
        en: data.slug_en,
        hi: data.slug_hi
      },
      description: {
        en: data.description_en,
        hi: data.description_hi
      },
      banner_image: deskBannerImage
        ? URL.createObjectURL(deskBannerImage)
        : cData?.banner_image || ''
    };

    dispatch(addEditAuthor(authorData))
      .then((response: any) => {
        if (!response.error) {
          setDeskBannerImage(null);
          toast.success('Author details saved successfully!');
        } else {
          toast.error(response.payload || 'Something went wrong!');
        }
      })
      .catch(() => toast.error('Something went wrong!'));
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Publication Author Page
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <Card>
                <CardHeader>
                  <CardTitle>Page Details</CardTitle>
                </CardHeader>

                <CardContent className="space-y-2 p-6 pt-0">
                  <FormItem>
                    <FormLabel>Desktop Banner Image</FormLabel>
                    <FileUploader
                      value={deskBannerImage ? [deskBannerImage] : []}
                      onValueChange={(newFiles: any) => {
                        setDeskBannerImage(newFiles[0] || null);
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof cData?.banner_image === 'string' && (
                      <FileViewCard existingImageURL={cData.banner_image} />
                    )}
                  </FormItem>
                </CardContent>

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

                  {/* English Tab */}
                  <TabsContent value="English">
                    <CardHeader>
                      <CardTitle>ENGLISH-AUTHOR</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="space-y-1">
                        <Label>Author Name</Label>
                        <Input
                          {...form.register('name_en')}
                          placeholder="Enter Author Name"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>Slug</Label>
                        <Input
                          {...form.register('slug_en')}
                          placeholder="Enter Slug"
                        />
                      </div>
                      <div className="space-y-1">
                        <CustomTextEditor
                          name="description_en"
                          label="Full Description"
                          value={form.watch('description_en')}
                          onChange={(value) =>
                            form.setValue('description_en', value)
                          }
                        />
                      </div>
                    </CardContent>
                  </TabsContent>

                  {/* Hindi Tab */}
                  <TabsContent value="Hindi">
                    <CardHeader>
                      <CardTitle>HINDI-AUTHOR</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="space-y-1">
                        <Label>Author Name</Label>
                        <Input
                          {...form.register('name_hi')}
                          placeholder="लेखक का नाम दर्ज करें"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>Slug</Label>
                        <Input
                          {...form.register('slug_hi')}
                          placeholder="स्लग दर्ज करें"
                        />
                      </div>
                      <div className="space-y-1">
                        <CustomTextEditor
                          name="description_hi"
                          label="Full Description"
                          value={form.watch('description_hi')}
                          onChange={(value) =>
                            form.setValue('description_hi', value)
                          }
                        />
                      </div>
                    </CardContent>
                  </TabsContent>
                </Tabs>
              </Card>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="flex justify-center">
          <Button type="submit" onClick={form.handleSubmit(handleSubmit)}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
};

export default Page;
