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
import CustomAudioFileUploader from '@/utils/CustomAudioFileUploader';
import { fetchPoojaCategoryList } from '@/redux/slices/yugrishi_pooja_center/categorySlice';
import {
  addEditPoojaList,
  fetchSinglePoojaList,
  IPoojaList,
  updatePoojaListData
} from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import {
  fetchPoojaMainItemList,
  fetchPoojaSubItemList,
  fetchPoojaSubItemListBasedOnSelectedMainItems
} from '@/redux/slices/yugrishi_pooja_center/itemSlice';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singlePoojaListState: { addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.poojaList);

  const {
    poojaCategoryList: {
      loading: categoryListLoading,
      data: categoriesList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaCategory);
  const {
    poojaMainItemsList: {
      data: mainItemsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaItem);
  const {
    poojaSubItemsList: {
      data: subItemsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaItem);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchPoojaCategoryList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchCategory = (inputValue: string) => {
    setCategoryQuery(inputValue);
    debouncedSearchCategory(inputValue);
  };

  // Code for the Multiple Selection on Search For Pooja Main Items DropDown
  const [poojaMainItemQuery, setPoojaMainItemQuery] =
    React.useState<string>('');
  // Debounced function for searching Main Item Query
  const debouncedSearchMainItem = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(
          fetchPoojaMainItemList({
            field: 'name',
            keyword: query,
            active: true
          })
        );
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchMainItem = (inputValue: string) => {
    setPoojaMainItemQuery(inputValue);
    debouncedSearchMainItem(inputValue);
  };

  // Code for the Multiple Selection on Search For Pooja Main Items DropDown
  const [poojaSubItemQuery, setPoojaSubItemQuery] = React.useState<string>('');
  // Debounced function for searching Main Item Query
  const debouncedSearchSubItem = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(
          fetchPoojaSubItemListBasedOnSelectedMainItems({
            field: 'name',
            keyword: query,
            active: true
          })
        );
      }
    }, 800),
    [dispatch]
  );

  // Handle search input change
  const handleSearchSubItem = (inputValue: string) => {
    setPoojaSubItemQuery(inputValue);
    debouncedSearchSubItem(inputValue);
  };

  useEffect(() => {
    dispatch(fetchPoojaSubItemListBasedOnSelectedMainItems());
  }, [(cData as IPoojaList)?.mainItems]);

  const form = useForm();

  useEffect(() => {
    if (!entityId) {
      const title = (cData as IPoojaList)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updatePoojaListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(cData as IPoojaList)?.title, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaListData({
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
    const requiredFields: (keyof IPoojaList)[] = ['title', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaList)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaList]?: string } = {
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
      dispatch(addEditPoojaList(entityId || null)).then((response: any) => {
        if (!response?.error) {
          setSeoImage(null);
          setMobBannerImage(null);
          router.push('/dashboard/pooja/list');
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
            Yugrishi Pooja List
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
                              name="title"
                              // control={form.control}
                              label="Title"
                              required={true}
                              placeholder="Enter your Yugrishi Pooja title"
                              value={(cData as IPoojaList)?.title}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(cData as IPoojaList)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="shortDescription"
                              // control={form.control}
                              label="Short Description"
                              required={true}
                              placeholder="Enter your Yugrishi Pooja Short Description"
                              value={(cData as IPoojaList)?.shortDescription}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(cData as IPoojaList)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                            <CustomReactSelect
                              options={categoryQuery ? categoriesList : []}
                              label="Category"
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option._id}
                              placeholder="Select Yugrishi Pooja Category"
                              onInputChange={handleSearchCategory}
                              onChange={(e: any) =>
                                handleInputChange({
                                  target: { name: 'categories', value: e }
                                })
                              }
                              value={(cData as IPoojaList)?.categories || []}
                            />

                            <CustomReactSelect
                              options={poojaMainItemQuery ? mainItemsList : []}
                              isMulti
                              label="Pooja Main Items"
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option._id}
                              placeholder="Select Yugrishi Pooja Main Items"
                              onInputChange={handleSearchMainItem}
                              onChange={(e: any) =>
                                handleInputChange({
                                  target: { name: 'mainItems', value: e }
                                })
                              }
                              value={(cData as IPoojaList)?.mainItems || []}
                            />
                            <CustomReactSelect
                              isMulti
                              options={subItemsList || []}
                              label="Pooja Sub Item"
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option._id}
                              placeholder="Select Yugrishi Pooja Sub Item"
                              // onInputChange={handleSearchSubItem}
                              onChange={(e: any) =>
                                handleInputChange({
                                  target: { name: 'subItems', value: e }
                                })
                              }
                              value={(cData as IPoojaList)?.subItems || []}
                            />
                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(cData as IPoojaList)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={(cData as IPoojaList)?.metaDescription}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={(cData as IPoojaList)?.metaKeywords || ''}
                              onChange={handleInputChange}
                            />

                            <div className="space-y-1">
                              <CustomTextEditor
                                name="customCode"
                                label="Custom Code (Header)"
                                value={(cData as IPoojaList)?.customCode || ''}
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
                                {typeof (cData as IPoojaList)?.seoImage ===
                                  'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPoojaList)?.seoImage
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
                                {typeof (cData as IPoojaList)
                                  ?.desk_banner_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPoojaList)
                                            ?.desk_banner_image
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
                                {typeof (cData as IPoojaList)
                                  ?.mob_banner_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPoojaList)
                                            ?.mob_banner_image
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
                                {typeof (cData as IPoojaList)
                                  ?.thumbnail_image === 'string' && (
                                  <>
                                    <div className="max-h-48 space-y-4">
                                      <FileViewCard
                                        existingImageURL={
                                          (cData as IPoojaList)?.thumbnail_image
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
                        <CardTitle>YUGRISHI POOJA WEB STATUS</CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPoojaList)?.web?.active}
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
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>WEB-ENGLISH</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPoojaList)?.web?.title?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="cardShortDescription">
                                  Card Short Description for List{' '}
                                </Label>
                                <Input
                                  name="web.cardShortDescription.en"
                                  placeholder="Enter your Card Short Description for List"
                                  value={
                                    (cData as IPoojaList)?.web
                                      ?.cardShortDescription?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.shortDescription.en"
                                  label="Detail Page Short Description"
                                  value={
                                    (cData as IPoojaList)?.web?.shortDescription
                                      ?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.shortDescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.description.en"
                                  label="Description"
                                  value={
                                    (cData as IPoojaList)?.web?.description
                                      ?.en || ''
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
                          </>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>WEB-HINDI</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="web.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPoojaList)?.web?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="cardShortDescription">
                                  Card Short Description for List{' '}
                                </Label>
                                <Input
                                  name="web.cardShortDescription.hi"
                                  placeholder="Enter your Card Short Description for List"
                                  value={
                                    (cData as IPoojaList)?.web
                                      ?.cardShortDescription?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.shortDescription.hi"
                                  label="Short Description"
                                  value={
                                    (cData as IPoojaList)?.web?.shortDescription
                                      ?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'web.shortDescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="web.description.hi"
                                  label="Description"
                                  value={
                                    (cData as IPoojaList)?.web?.description
                                      ?.hi || ''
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
                          </>
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="app">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle className="">
                          YUGRISHI POOJA APP STATUS
                        </CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPoojaList)?.app?.active}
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
                          <>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APP-ENGLISH</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="app.title.en"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPoojaList)?.app?.title?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="cardShortDescription">
                                  Card Short Description for List{' '}
                                </Label>
                                <Input
                                  name="app.cardShortDescription.en"
                                  placeholder="Enter your Card Short Description for List"
                                  value={
                                    (cData as IPoojaList)?.app
                                      ?.cardShortDescription?.en || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.shortDescription.en"
                                  label="Short Description"
                                  value={
                                    (cData as IPoojaList)?.app?.shortDescription
                                      ?.en || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.shortDescription.en',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.description.en"
                                  label="Description"
                                  value={
                                    (cData as IPoojaList)?.app?.description
                                      ?.en || ''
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
                          </>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <>
                            <CardHeader className="flex flex-row items-center justify-between">
                              <CardTitle>APP-HINDI</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="space-y-1">
                                <Label htmlFor="name">Title</Label>
                                <Input
                                  name="app.title.hi"
                                  placeholder="Enter your Title"
                                  value={
                                    (cData as IPoojaList)?.app?.title?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <Label htmlFor="cardShortDescription">
                                  Card Short Description for List{' '}
                                </Label>
                                <Input
                                  name="app.cardShortDescription.hi"
                                  placeholder="Enter your Card Short Description for List"
                                  value={
                                    (cData as IPoojaList)?.app
                                      ?.cardShortDescription?.hi || ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.shortDescription.hi"
                                  label="Short Description"
                                  value={
                                    (cData as IPoojaList)?.app?.shortDescription
                                      ?.hi || ''
                                  }
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'app.shortDescription.hi',
                                        value: value,
                                        type: 'text'
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="space-y-1">
                                <CustomTextEditor
                                  name="app.description.hi"
                                  label="Description"
                                  value={
                                    (cData as IPoojaList)?.app?.description
                                      ?.hi || ''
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
                          </>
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
