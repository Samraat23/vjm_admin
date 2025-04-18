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
import CustomDropdown from '@/utils/CustomDropdown';
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditBookList,
  fetchSingleBookList,
  IBook,
  updateBookListData
} from '@/redux/slices/publication/bookSlice';
import { fetchPublicationCategoryList } from '@/redux/slices/publication/categorySlice';
import { fetchAuthorList } from '@/redux/slices/publication/authorSlice';
import { fetchPublisherList } from '@/redux/slices/publication/publisherSlice';
import { Loader2, X } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const bookType = ['ebook', 'spiritual'];
  const fileInputRef = React.useRef<HTMLInputElement>(null); // Ref for file input

  const handleButtonClick = () => {
    fileInputRef.current?.click(); // Programmatically trigger input
  };

  const {
    singleBookListState: { data: bData, addEditLoading }
  } = useAppSelector((state) => state.book);

  const {
    tagListState: { loading: tagListLoading, data: tagsList = [] }
  } = useAppSelector((state) => state.tags);

  const {
    publicationCategoryList: { data: categoryList = [] }
  } = useAppSelector((state) => state.publicationcategory);
  const {
    authorList: { data: authorList = [] }
  } = useAppSelector((state) => state.author);

  const {
    publisherListState: { data: publisherList = [] }
  } = useAppSelector((state) => state.publishers);

  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [featuredImage, setFeaturedImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [otherImages, setOtherImages] = React.useState<File[]>([]);
  const [existingImagesURL, setExistingImagesURL] = React.useState<string[]>(
    []
  );

  // 📌 Handle File Selection
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files || []);
      setOtherImages((prev) => [...prev, ...files]);

      // Generate image previews
      const newPreviews = files.map((file: any) => URL.createObjectURL(file));
      setExistingImagesURL((prev) => [...prev, ...newPreviews]);
    }
  };

  // 📌 Remove Selected Image
  const removeImage = (index: number) => {
    setOtherImages((prev) => {
      const updatedImages = prev.filter((_, i) => i !== index);
      return updatedImages.length ? updatedImages : []; // Ensure it's an empty array when all removed
    });

    setExistingImagesURL((prev) => {
      const updatedURLs = prev.filter((_, i) => i !== index);
      return updatedURLs.length ? updatedURLs : []; // Ensure it's an empty array when all removed
    });
  };

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(
          fetchPublicationCategoryList({ field: 'name', keyword: query })
        );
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

  // Code for the Multiple Selection on Search For Tags DropDown
  const [authorQuery, setAuthorQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchAuthor = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchAuthorList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchAuthor = (inputValue: string) => {
    setAuthorQuery(inputValue);
    debouncedSearchAuthor(inputValue);
  };

  // Code for the Multiple Selection on Search For Tags DropDown
  const [pubisherQuery, setPublisherQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchPublisher = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchPublisherList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchPublisher = (inputValue: string) => {
    setPublisherQuery(inputValue);
    debouncedSearchPublisher(inputValue);
  };

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  const form = useForm({});

  useEffect(() => {
    if (!entityId) {
      const title = (bData as IBook)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateBookListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(bData as IBook)?.title, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleBookList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateBookListData({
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
  const handleSubmit = (e: any) => {
    e.preventDefault();
    const requiredFields: (keyof IBook)[] = ['title', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(bData as IBook)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IBook]?: string } = {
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

    if (otherImages.length === 0) {
      dispatch(updateBookListData({ ['other_images']: [] })); // Set empty array when no images
    } else {
      dispatch(updateBookListData({ ['other_images']: otherImages }));
    }

    try {
      dispatch(addEditBookList(entityId || null)).then((response: any) => {
        if (!response?.error) {
          setSeoImage(null);
          router.push('/dashboard/publication/books/list');
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  React.useEffect(() => {
    if (bData?.other_images) {
      setExistingImagesURL(bData?.other_images?.map((img: any) => img) || []);
      setOtherImages(bData?.other_images?.map((img: any) => img) || []);
    }
  }, [bData]);

  const handleToggle = async (checked: boolean) => {
    const updatedData = { our_status: checked };
    try {
      dispatch(updateBookListData(updatedData));
      const result = await dispatch(addEditBookList()).unwrap();
      toast.success('Status Updated Successfully!');
    } catch (error: any) {
      console.error('Error updating active status:', error);
      toast.error('Failed to Update Status');
    }
  };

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
                            value={(bData as IBook)?.title}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            required={true}
                            name="slug"
                            // control={form.control}
                            label="Slug"
                            placeholder="Enter your Slug"
                            value={(bData as IBook)?.slug}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="shortDescription"
                            // control={form.control}
                            label="Short Description"
                            required={true}
                            placeholder="Enter your Book List Short Description"
                            value={(bData as IBook)?.shortDescription}
                            onChange={handleInputChange}
                          />

                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="mrp"
                              // control={form.control}
                              label="Maximum Retail Price"
                              required={true}
                              placeholder="Enter your Book MRP"
                              value={(bData as IBook)?.mrp}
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
                              value={(bData as IBook)?.selling_price}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="edition"
                              // control={form.control}
                              label="Edition"
                              placeholder="Enter your Book Edition"
                              value={(bData as IBook)?.edition}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="no_of_pages"
                              // control={form.control}
                              label="Number of Pages"
                              placeholder="Enter your Book Number of Pages"
                              value={(bData as IBook)?.no_of_pages}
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
                              value={(bData as IBook)?.sku_code}
                              type="text"
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="isbn_code"
                              // control={form.control}
                              label="ISBN Code"
                              placeholder="Enter your Book ISBN Code"
                              value={(bData as IBook)?.isbn_code}
                              type="text"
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
                              value={(bData as IBook)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="rating"
                              // control={form.control}
                              label="Rating Out of Five"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(bData as IBook)?.rating || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <CustomTextField
                            name="publish_date"
                            // control={form.control}
                            label="Publish Date"
                            placeholder="Enter your Sequence"
                            type="date"
                            value={
                              (bData as IBook)?.publish_date
                                ? new Date((bData as IBook).publish_date)
                                    .toISOString()
                                    .split('T')[0]
                                : ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomDropdown
                            label="Book Language"
                            name="language"
                            placeholder="Select Book Language"
                            value={(bData as IBook)?.language || ''}
                            defaultValue={(bData as IBook)?.language || ''}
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
                            value={(bData as IBook)?.tags || []}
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
                            value={(bData as IBook)?.categories || []}
                          />
                          <CustomReactSelect
                            options={authorQuery ? authorList : []}
                            isMulti
                            label="Author"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Search keyword to Select Book Author"
                            onInputChange={handleSearchAuthor}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'authors', value: e }
                              })
                            }
                            value={(bData as IBook)?.authors || []}
                          />
                          <CustomReactSelect
                            options={pubisherQuery ? publisherList : []}
                            isMulti
                            label="Publisher"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Select Keyword to Select Book Publisher"
                            onInputChange={handleSearchPublisher}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'publishers', value: e }
                              })
                            }
                            value={(bData as IBook)?.publishers || []}
                          />

                          <div className="my-5 flex items-center justify-around space-x-6">
                            <FormLabel>
                              BOOK TYPE:{' '}
                              <span className="text-md text-red-600">*</span>{' '}
                            </FormLabel>
                            {bookType.map((type: string) => (
                              <div
                                key={type}
                                className="flex items-center space-x-2"
                              >
                                <FormLabel>{type.toUpperCase()}</FormLabel>
                                <Checkbox
                                  checked={
                                    (bData as IBook)?.book_type?.[type] || false
                                  }
                                  onCheckedChange={
                                    (checked: boolean) =>
                                      handleInputChange({
                                        target: {
                                          name: `book_type.${type}`,
                                          type: 'checkbox',
                                          checked: checked
                                        }
                                      }) // Pass correct type
                                  }
                                />
                              </div>
                            ))}
                          </div>

                          {(bData as IBook)?.book_type?.spiritual && (
                            <div className="space-y-1">
                              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                                <CustomTextField
                                  name="spiritual_book.height"
                                  // control={form.control}
                                  label="Book Height"
                                  required={true}
                                  placeholder="Enter your Book Height"
                                  value={
                                    (bData as IBook)?.spiritual_book?.height
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextField
                                  name="spiritual_book.width"
                                  // control={form.control}
                                  label="Book Width"
                                  required={true}
                                  placeholder="Enter your Book Width"
                                  value={
                                    (bData as IBook)?.spiritual_book?.width
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="!mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                                <CustomTextField
                                  name="spiritual_book.weight"
                                  // control={form.control}
                                  label="Book Weight"
                                  placeholder="Enter your Book Weight"
                                  value={
                                    (bData as IBook)?.spiritual_book?.weight
                                  }
                                  onChange={handleInputChange}
                                />
                                <CustomTextField
                                  name="spiritual_book.binding"
                                  // control={form.control}
                                  label="Book Binding (Cover Type)"
                                  placeholder="Enter your Book Binding & Cover Type"
                                  value={
                                    (bData as IBook)?.spiritual_book?.binding
                                  }
                                  onChange={handleInputChange}
                                />
                                <div className="flex items-center gap-3">
                                  <p>Our Status</p>
                                  <Switch
                                    // checked={}
                                    name="our_status"
                                    checked={(bData as IBook)?.our_status}
                                    onCheckedChange={(checked: any) =>
                                      handleInputChange({
                                        target: {
                                          type: 'checkbox',
                                          name: 'our_status',
                                          checked
                                        }
                                      })
                                    }
                                    aria-label="Toggle Active Status"
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          <CustomTextField
                            name="metaTitle"
                            // control={form.control}
                            label="Meta Title"
                            placeholder="Enter your Meta Title"
                            value={(bData as IBook)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={(bData as IBook)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeywords"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={(bData as IBook)?.metaKeywords || ''}
                            onChange={handleInputChange}
                          />

                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={(bData as IBook)?.customCode || ''}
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
                              {typeof (bData as IBook)?.seoImage ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IBook)?.seoImage
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <FormItem className="space-y-3">
                            <FormLabel>Desktop Banner Image</FormLabel>
                            <FileUploader
                              value={deskBannerImage ? [deskBannerImage] : []}
                              onValueChange={(newFiles: any) => {
                                setDeskBannerImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'desk_banner_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (bData as IBook)?.desk_banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IBook)?.desk_banner_image ||
                                        ''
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
                              {typeof (bData as IBook)?.mob_banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IBook)?.mob_banner_image || ''
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                          <FormItem className="space-y-3">
                            <FormLabel>Featured Image</FormLabel>
                            <FileUploader
                              value={featuredImage ? [featuredImage] : []}
                              onValueChange={(newFiles: any) => {
                                setFeaturedImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'featured_image',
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
                              {typeof (bData as IBook)?.featured_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IBook)?.featured_image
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
                              {typeof (bData as IBook)?.thumbnail_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IBook)?.thumbnail_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <div className="space-y-4">
                            {/* File Input */}
                            <input
                              type="file"
                              multiple
                              accept="image/*"
                              onChange={handleFileChange}
                              className="hidden"
                              ref={fileInputRef} // Assign ref to input
                            />

                            {/* Button to Trigger File Input */}
                            <Button
                              variant="outline"
                              type="button"
                              onClick={handleButtonClick}
                            >
                              Select Other Images
                            </Button>

                            {/* Selected Images Preview */}
                            <div className="flex flex-wrap gap-4">
                              {existingImagesURL.map((image, index) => (
                                <div key={index} className="relative h-24 w-24">
                                  <img
                                    src={image}
                                    alt={`Selected ${index}`}
                                    className="h-full w-full rounded-lg border object-cover"
                                  />
                                  <button
                                    className="absolute right-1 top-1 rounded-full bg-red-500 p-1 text-white"
                                    onClick={() => removeImage(index)}
                                  >
                                    <X size={14} />
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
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
                        checked={(bData as IBook)?.web?.active}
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
                                name="web.title.en"
                                placeholder="Enter your Title"
                                value={(bData as IBook)?.web?.title?.en || ''}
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
                                  (bData as IBook)?.web?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.en"
                                label="Description"
                                value={
                                  (bData as IBook)?.web?.description?.en || ''
                                }
                                required={false}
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
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="web.title.hi"
                                placeholder="Enter your Title"
                                value={(bData as IBook)?.web?.title?.hi || ''}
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
                                  (bData as IBook)?.web?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.hi"
                                label="Description"
                                value={
                                  (bData as IBook)?.web?.description?.hi || ''
                                }
                                required={false}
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
                        checked={(bData as IBook)?.web?.active}
                        // onCheckedChange={handleToggle}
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

                      <TabsContent value="English">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="app.title.en"
                                placeholder="Enter your Title"
                                value={(bData as IBook)?.app?.title?.en || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (bData as IBook)?.app?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.en"
                                label="Description"
                                value={
                                  (bData as IBook)?.app?.description?.en || ''
                                }
                                required={false}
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
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="app.title.hi"
                                placeholder="Enter your Title"
                                value={(bData as IBook)?.app?.title?.hi || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (bData as IBook)?.app?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.hi"
                                label="Description"
                                value={
                                  (bData as IBook)?.app?.description?.hi || ''
                                }
                                required={false}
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
          <Button
            type="submit"
            onClick={(e: any) => handleSubmit(e)}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4" />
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
}
