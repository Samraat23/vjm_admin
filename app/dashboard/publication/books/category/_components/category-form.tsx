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
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addEditPublicationCategory,
  fetchSinglePublicationCategory,
  IPublicationCategory,
  updatePublicationCategoryData
} from '@/redux/slices/publication/categorySlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import { Loader2 } from 'lucide-react';

export default function CategoryForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singlePublicationCategoryState: { addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.publicationcategory);
  const [files, setFiles] = React.useState<File[]>([]);
  const [bannerImage, setBannerImage] = React.useState<File | null>(null);
  const [logoImage, setLogoImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [tagQuery, setTagQuery] = React.useState<string>('');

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

  const {
    tagListState: {
      loading: tagListLoading,
      data: tagsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);
  const debouncedSearchTags = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchTagList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  const handleSearchTag = (inputValue: string) => {
    setTagQuery(inputValue);
    debouncedSearchTags(inputValue);
  };

  useEffect(() => {
    if (!entityId) {
      const name = (cData as IPublicationCategory)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updatePublicationCategoryData({ ['slug']: generatedSlug }));
      }
    }
  }, [(cData as IPublicationCategory)?.name, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePublicationCategory(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePublicationCategoryData({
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

  // function onSubmit() {
  //     dispatch(addEditPublicationCategory(entityId || null))
  //         .then((response) => {
  //             if (response.payload.success) {
  //                 router.push('/dashboard/publication/books/category');
  //                 toast.success(response.payload.message);
  //             }
  //         })
  //         .catch((err) => console.error('Error:', err));
  // }

  const handleSubmit = () => {
    const requiredFields: (keyof IPublicationCategory)[] = ['name', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPublicationCategory)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPublicationCategory]?: string } = {
        name: 'Name',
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
      dispatch(addEditPublicationCategory(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            setSeoImage(null);
            router.push('/dashboard/publication/books/category');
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
            Publication Category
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
                        <Form {...form}>
                          <form
                            onSubmit={form.handleSubmit(handleSubmit)}
                            className="space-y-8"
                          >
                            {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                            <CustomTextField
                              name="name"
                              // control={form.control}
                              label="Name"
                              required={true}
                              placeholder="Enter your Publication Category Name"
                              value={(cData as IPublicationCategory)?.name}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(cData as IPublicationCategory)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={
                                (cData as IPublicationCategory)?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />
                            <CustomReactSelect
                              options={tagQuery ? tagsList : []}
                              isMulti
                              label="Tags"
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option._id}
                              placeholder="Select Tags For Wisdom List"
                              onInputChange={handleSearchTag}
                              onChange={(e: any) =>
                                handleInputChange({
                                  target: { name: 'tags', value: e }
                                })
                              }
                              value={
                                (cData as IPublicationCategory)?.tags || []
                              }
                            />
                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(cData as IPublicationCategory)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={
                                (cData as IPublicationCategory)?.metaDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (cData as IPublicationCategory)?.metaKeywords ||
                                ''
                              }
                              onChange={handleInputChange}
                            />

                            <div className="space-y-1">
                              <CustomTextEditor
                                name="customCode"
                                label="Custom Code (Header)"
                                value={
                                  (cData as IPublicationCategory)?.customCode ||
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
                                {typeof (cData as IPublicationCategory)
                                  ?.seoImage === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPublicationCategory)
                                            ?.seoImage
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>

                            <FormItem className="space-y-3">
                              <FormLabel>
                                Mobile Banner Image (Website)
                              </FormLabel>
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
                                {typeof (cData as IPublicationCategory)
                                  ?.mob_banner_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPublicationCategory)
                                            ?.mob_banner_image
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>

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
                                {typeof (cData as IPublicationCategory)
                                  ?.banner_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPublicationCategory)
                                            ?.banner_image
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            <FormItem className="space-y-3">
                              <FormLabel>Logo Image</FormLabel>
                              <FileUploader
                                value={logoImage ? [logoImage] : []}
                                onValueChange={(newFiles: any) => {
                                  setLogoImage(newFiles[0] || null);
                                  handleInputChange({
                                    target: {
                                      name: 'logo_image',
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
                                {typeof (cData as IPublicationCategory)
                                  ?.logo_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPublicationCategory)
                                            ?.logo_image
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
                                // onUpload={handleInputChange}
                                accept={{ 'image/*': [] }}
                                // maxFiles={2}
                                maxSize={1024 * 1024 * 2}
                                // multiple
                              />
                              <>
                                {typeof (cData as IPublicationCategory)
                                  ?.thumbnail_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPublicationCategory)
                                            ?.thumbnail_image
                                        }
                                      />
                                    </div>
                                  </>
                                )}
                              </>
                            </FormItem>
                            {/* </div> */}
                          </form>
                        </Form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>WISDOM CATEGORY WEB STATUS</CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPublicationCategory)?.web?.active}
                          // onCheckedChange={handleToggle}
                          onCheckedChange={(checked: any) =>
                            handleInputChange({
                              target: {
                                type: 'checkbox',
                                name: 'web.active',
                                checked
                              }
                            })
                          }
                          aria-label="Toggle Active Status"
                        />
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

                        <TabsContent value="English">
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>WEB-ENGLISH</CardTitle>
                            {/* <Switch
                                                            checked={(cData as IPublicationCategory)?.web?.active}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPublicationCategory)?.web?.title
                                    ?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPublicationCategory)?.web
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.en"
                                label="Description"
                                value={
                                  (cData as IPublicationCategory)?.web
                                    ?.description?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>WEB-HINDI</CardTitle>
                            {/* <Switch
                                                            checked={false}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                          </CardHeader>

                          {/* English Form */}
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.title.hi"
                                placeholder="Enter your Title"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPublicationCategory)?.web?.title
                                    ?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPublicationCategory)?.web
                                    ?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.hi"
                                label="Description"
                                value={
                                  (cData as IPublicationCategory)?.web
                                    ?.description?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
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
                          WISDOM CATEGORY APP STATUS
                        </CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPublicationCategory)?.app?.active}
                          onCheckedChange={(checked: any) =>
                            handleInputChange({
                              target: {
                                type: 'checkbox',
                                name: 'app.active',
                                checked
                              }
                            })
                          }
                          aria-label="Toggle Active Status"
                        />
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
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>APP-ENGLISH</CardTitle>
                            {/* <Switch
                                                            checked={true}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                          </CardHeader>

                          {/* English Form */}
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="app.title.en"
                                placeholder="Enter your Title"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPublicationCategory)?.app?.title
                                    ?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.en"
                                placeholder="Enter your Short Description"
                                value={
                                  (cData as IPublicationCategory)?.app
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.en"
                                label="Description"
                                value={
                                  (cData as IPublicationCategory)?.app
                                    ?.description?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>APP-HINDI</CardTitle>
                            {/* <Switch
                                                            checked={false}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                          </CardHeader>

                          {/* English Form */}
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="app.title.hi"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPublicationCategory)?.app?.title
                                    ?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                value={
                                  (cData as IPublicationCategory)?.app
                                    ?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.hi"
                                label="Description"
                                value={
                                  (cData as IPublicationCategory)?.app
                                    ?.description?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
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
          <Button
            type="submit"
            onClick={() => handleSubmit()}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Sumbit...
              </>
            ) : (
              'Submit'
            )}
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
