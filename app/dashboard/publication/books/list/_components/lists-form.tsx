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
  addEditWisdomList,
  fetchSingleWisdomList,
  fetchWisdomCategoryList,
  IWisdom,
  updateWisdomListData
} from '@/redux/slices/wisdomSlice';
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

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleBookListState: { data: wData }
  } = useAppSelector((state) => state.book);

  const {
    tagListState: { loading: tagListLoading, data: tagsList = [] }
  } = useAppSelector((state) => state.tags);

  const [bannerImage, setBannerImage] = React.useState<File | null>(null);
  const [featuredImage, setFeaturedImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  console.log('The bData value is:', wData);

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchWisdomCategoryList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchCategory = (inputValue: string) => {
    setCategoryQuery(inputValue);
    debouncedSearchCategory(inputValue);
  };

  // Code for the Multiple Selection on Search For Tags DropDown
  const [tagQuery, setTagQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchTags = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchTagList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchTag = (inputValue: string) => {
    setTagQuery(inputValue);
    debouncedSearchTags(inputValue);
  };

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  const form = useForm({});

  useEffect(() => {
    const title = (wData as IWisdom)?.title;
    if (title) {
      const generatedSlug = slugify(title, {
        lower: true,
        strict: true,
        trim: true
      });
      dispatch(updateWisdomListData({ ['slug']: generatedSlug }));
    }
  }, [(wData as IWisdom)?.title]);

  useEffect(() => {
    console.log('The useEffect is Called');
    if (entityId) {
      dispatch(fetchSingleWisdomList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('The handleInputChangeValue is:', name, value);
    dispatch(
      updateWisdomListData({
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

  console.log('The WData value is:', wData);
  const handleSubmit = () => {
    const requiredFields: (keyof IWisdom)[] = ['title', 'slug', 'content_type'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IWisdom)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IWisdom]?: string } = {
        title: 'Title',
        slug: 'Slug',
        content_type: 'Content Type'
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
      dispatch(addEditWisdomList(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/wisdom/list');
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  console.log('The wData value is:', wData);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Book List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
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
                            name="title"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter your Book List title"
                            value={(wData as IWisdom)?.title}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            required={true}
                            name="slug"
                            // control={form.control}
                            label="Slug"
                            placeholder="Enter your Slug"
                            value={(wData as IWisdom)?.slug}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="shortDescription"
                            // control={form.control}
                            label="Short Description"
                            required={true}
                            placeholder="Enter your Book List Short Description"
                            value={(wData as IWisdom)?.shortDescription}
                            onChange={handleInputChange}
                          />

                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="mrp"
                              // control={form.control}
                              label="Maximum Retail Price"
                              required={true}
                              placeholder="Enter your Book MRP"
                              value={(wData as IWisdom)?.shortDescription}
                              type="number"
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="selling_price"
                              // control={form.control}
                              label="Selling Price"
                              required={true}
                              placeholder="Enter your Book Selling Price"
                              type="number"
                              value={(wData as IWisdom)?.shortDescription}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="edition"
                              // control={form.control}
                              label="Edition"
                              placeholder="Enter your Book Edition"
                              value={(wData as IWisdom)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="no_of_pages"
                              // control={form.control}
                              label="Number of Pages"
                              placeholder="Enter your Book Number of Pages"
                              value={(wData as IWisdom)?.metaTitle}
                              type="number"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="sku_code"
                              // control={form.control}
                              label="SKU Code"
                              placeholder="Enter your Book SKU Code"
                              value={(wData as IWisdom)?.metaTitle}
                              type="number"
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="isbn"
                              // control={form.control}
                              label="ISBN Code"
                              placeholder="Enter your Book ISBN Code"
                              value={(wData as IWisdom)?.metaTitle}
                              type="number"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(wData as IWisdom)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="rating"
                              // control={form.control}
                              label="Rating Out of Five"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(wData as IWisdom)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <CustomTextField
                            name="publish"
                            // control={form.control}
                            label="Publish Date"
                            placeholder="Enter your Sequence"
                            type="date"
                            value={(wData as IWisdom)?.sequence || ''}
                            onChange={handleInputChange}
                          />
                          <CustomDropdown
                            label="Book Language"
                            name="language"
                            placeholder="Select Book Language"
                            value={(wData as IWisdom)?.prefered_language || ''}
                            defaultValue={
                              (wData as IWisdom)?.prefered_language || ''
                            }
                            data={languageData}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'language',
                                  value: value.value
                                }
                              })
                            }
                          />
                          <CustomReactSelect
                            options={tagQuery ? tagsList : []}
                            isMulti
                            label="Tags"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Select Tags For Book List"
                            onInputChange={handleSearchTag}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'tags', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.tags || []}
                          />
                          <CustomReactSelect
                            options={categoryQuery ? categoryList : []}
                            isMulti
                            label="Category"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Search Keyword to Select Book Category"
                            onInputChange={handleSearchCategory}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'categories', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.categories || []}
                          />
                          <CustomReactSelect
                            options={categoryQuery ? categoryList : []}
                            isMulti
                            label="Author"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Search keyword to Select Book Author"
                            onInputChange={handleSearchCategory}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'categories', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.categories || []}
                          />
                          <CustomReactSelect
                            options={categoryQuery ? categoryList : []}
                            isMulti
                            label="Publisher"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Select Keyword to Select Book Publisher"
                            onInputChange={handleSearchCategory}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'categories', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.categories || []}
                          />
                          <CustomDropdown
                            // control={form.control}
                            label="Book Type"
                            name="book_type"
                            required={true}
                            placeholder="Select Book Type"
                            value={(wData as IWisdom)?.content_type}
                            defaultValue={
                              (wData as IWisdom)?.content_type || ''
                            }
                            data={[
                              { _id: 'ebook', name: 'E-Book' },
                              { _id: 'spiritual', name: 'Spiritual' }
                            ]}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content_type',
                                  value: value.value
                                }
                              })
                            }
                          />

                          {(wData as IWisdom)?.content_type === 'spiritual' && (
                            <div className="space-y-1">
                              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <CustomTextField
                                  name="spiritual.height"
                                  // control={form.control}
                                  label="Book Height"
                                  required={true}
                                  placeholder="Enter your Book Height"
                                  value={(wData as IWisdom)?.shortDescription}
                                  onChange={handleInputChange}
                                />
                                <CustomTextField
                                  name="spiritual.width"
                                  // control={form.control}
                                  label="Book Width"
                                  required={true}
                                  placeholder="Enter your Book Width"
                                  value={(wData as IWisdom)?.shortDescription}
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <CustomTextField
                                  name="spiritual.weight"
                                  // control={form.control}
                                  label="Book Weight"
                                  placeholder="Enter your Book Weight"
                                  value={(wData as IWisdom)?.metaTitle}
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                          )}

                          <CustomTextField
                            name="metaTitle"
                            // control={form.control}
                            label="Meta Title"
                            placeholder="Enter your Meta Title"
                            value={(wData as IWisdom)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={(wData as IWisdom)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeywords"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={(wData as IWisdom)?.metaKeywords || ''}
                            onChange={handleInputChange}
                          />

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
                              {typeof (wData as IWisdom)?.banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (wData as IWisdom)?.banner_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                          {/* <FormItem className="space-y-3">
                                                            <FormLabel>Logo Image</FormLabel>
                                                            <FileUploader
                                                                value={logoImage ? [logoImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setLogoImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'logo_image', type: 'file', files: newFiles } });
                                                                }}
                                                                // onUpload={handleInputChange}
                                                                accept={{ 'image/*': [] }}
                                                                // maxFiles={2}
                                                                maxSize={1024 * 1024 * 2}
                                                            // multiple
                                                            />
                                                             <>
                                                                {typeof (wData as IWisdom)?.logo_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard
                                                                            existingImageURL={(wData as IWisdom)?.logo_image }
                                                                        />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem> */}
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
                              {typeof (wData as IWisdom)?.thumbnail_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileCard
                                      existingImageURL={
                                        (wData as IWisdom)?.thumbnail_image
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
                      <CardTitle>BOOK LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(wData as IWisdom)?.web?.active}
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
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.general_prayer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.general_prayer.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.general_prayer.description.en"
                                label="Description"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.description?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.general_prayer.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.general_prayer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.general_prayer.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.general_prayer.description.en"
                                label="Description"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.description?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.general_prayer.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </TabsContent>

                {/* App Tab Content */}
                <TabsContent value="app">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-center gap-5">
                      <CardTitle>BOOK LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(wData as IWisdom)?.web?.active}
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
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.general_prayer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.general_prayer.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.general_prayer.description.en"
                                label="Description"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.description?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.general_prayer.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.general_prayer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.general_prayer.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.general_prayer.description.en"
                                label="Description"
                                value={
                                  (wData as IWisdom)?.web?.general_prayer
                                    ?.description?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.general_prayer.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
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
}
