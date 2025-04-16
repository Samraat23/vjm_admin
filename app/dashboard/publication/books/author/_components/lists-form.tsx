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
import {
  addEditAuthor,
  fetchSingleAuthor,
  fetchAuthorList,
  IAuthor,
  updateAuthorData
} from '@/redux/slices/publication/authorSlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomDropdown from '@/utils/CustomDropdown';
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomAudioFileUploader from '@/utils/CustomAudioFileUploader';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleAuthorState: { addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.author);
  const [bannerImage, setBannerImage] = React.useState<File | null>(null);
  const [authorImage, setAuthorImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleAuthor(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateAuthorData({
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

  React.useEffect(() => {
    if (!entityId) {
      const name = (cData as IAuthor)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateAuthorData({ ['slug']: generatedSlug }));
      }
    }
  }, [(cData as IAuthor)?.name, entityId]);

  const handleSubmit = () => {
    const requiredFields: (keyof IAuthor)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IAuthor)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IAuthor]?: string } = {
        title: 'Title',
        slug: 'Slug'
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
      dispatch(addEditAuthor(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/publication/books/author');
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
            Author Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="" onSubmit={form.handleSubmit(handleSubmit)}>
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="gen" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="gen"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      GENERAL
                    </TabsTrigger>

                    <TabsTrigger
                      value="eng"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      ENGLISH
                    </TabsTrigger>
                    <TabsTrigger
                      value="hin"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      HINDI
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="gen">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          GENERAL DETAILS
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-8">
                          <FormItem className="space-y-3">
                            <FormLabel>Banner Image</FormLabel>
                            <FileUploader
                              value={bannerImage ? [bannerImage] : []}
                              onValueChange={(newFiles: any) => {
                                setBannerImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'banner_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IAuthor)?.banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAuthor)?.banner_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <FormItem className="space-y-3">
                            <FormLabel>Mobile Banner Image (Website)</FormLabel>
                            <FileUploader
                              value={mobBannerImage ? [mobBannerImage] : []}
                              onValueChange={(newFiles: any) => {
                                setMobBannerImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'mob_banner_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IAuthor)?.mob_banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAuthor)?.mob_banner_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <FormItem className="space-y-3">
                            <FormLabel>Thumbnail Image</FormLabel>
                            <FileUploader
                              value={thumbnailImage ? [thumbnailImage] : []}
                              onValueChange={(newFiles: any) => {
                                setThumbnailImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'thumbnail_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IAuthor)?.thumbnail_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAuthor)?.thumbnail_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                          <FormItem className="space-y-3">
                            <FormLabel>Author Image</FormLabel>
                            <FileUploader
                              value={authorImage ? [authorImage] : []}
                              onValueChange={(newFiles: any) => {
                                setAuthorImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'author_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (cData as IAuthor)?.author_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (cData as IAuthor)?.author_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                          <CustomTextField
                            name="name"
                            //   control={form.control}
                            label="Name"
                            placeholder="Enter your name"
                            value={(cData as IAuthor)?.name}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="slug"
                            //   control={form.control}
                            label="Slug"
                            placeholder="Enter your Slug"
                            value={(cData as IAuthor)?.slug}
                            onChange={handleInputChange}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="eng">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          English Name
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-8">
                          <div className="space-y-1">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              name="title.en"
                              placeholder="Enter your Title"
                              value={(cData as IAuthor)?.title?.en?.toString()}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="hin">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          Hindi Name
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-8">
                          <div className="space-y-1">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              name="title.hi"
                              placeholder="Enter your Title"
                              value={(cData as IAuthor)?.title?.hi?.toString()}
                              onChange={handleInputChange}
                            />
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
              <Button type="submit">
                {addEditLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sumbit...
                  </>
                ) : (
                  'Submit'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
