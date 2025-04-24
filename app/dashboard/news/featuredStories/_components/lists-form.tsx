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
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditFeaturedStoriesList,
  fetchSingleFeaturedStoriesList,
  IFeaturedStories,
  updateFeaturedStoriesListData
} from '@/redux/slices/news/featuredStoriesSlice';
import { Checkbox } from '@/components/ui/checkbox';
import slugify from 'slugify';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter(); // Ref for file input

  const {
    singleFeaturedStoriesState: { data: jData }
  } = useAppSelector((state) => state.featuredstories);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);

  const form = useForm({});

  const [contentItems, setContentItems] = React.useState<
    { type: string; value: string | File }[]
  >([{ type: 'video', value: '' }]);

  console.log('The content items value is:', contentItems);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleFeaturedStoriesList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (jData as IFeaturedStories) {
      if (!Array.isArray(jData)) {
        setContentItems(jData?.contentItems || []);
      }
    }
  }, [jData]);

  useEffect(() => {
    if (!entityId) {
      const title = (jData as IFeaturedStories)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateFeaturedStoriesListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(jData as IFeaturedStories)?.title, entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateFeaturedStoriesListData({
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
    const requiredFields: (keyof IFeaturedStories)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(jData as IFeaturedStories)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IFeaturedStories]?: string } = {
        metaTitle: 'Meta Title',
        metaDescription: 'Meta Description',
        metaKeyword: 'Meta Keyword'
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
      dispatch(addEditFeaturedStoriesList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            setSeoImage(null);
            router.push('/dashboard/news/featuredStories');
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

  console.log('The jData value is:', jData);

  const handleAddContent = () => {
    setContentItems([...contentItems, { type: 'video', value: '' }]);
  };

  const handleRemoveContent = (index: number) => {
    if (contentItems.length > 1) {
      const updatedItems = contentItems.filter((_, i) => i !== index);
      setContentItems(updatedItems);
      dispatch(
        updateFeaturedStoriesListData({
          contentItems: updatedItems
        })
      );
    }
  };

  const handleContentTypeChange = (index: number, type: string) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = { type, value: '' };
    setContentItems(updatedItems);
    dispatch(updateFeaturedStoriesListData({ contentItems: updatedItems }));
  };

  const handleContentValueChange = (index: number, value: string | File) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = {
      ...updatedItems[index],
      value
    };
    setContentItems(updatedItems);
    dispatch(
      updateFeaturedStoriesListData({
        contentItems: updatedItems
      })
    );
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Featured Stories List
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
                        GENERAL
                      </CardTitle>
                    </CardHeader>

                    {/*  About the Event and Muliple Video Section */}
                    <CardContent>
                      <form className="space-y-8">
                        <div className="space-y-3">
                          <label className="font-medium">Content Items</label>
                          {contentItems?.map((item: any, index: number) => (
                            <div
                              key={index}
                              className="flex items-center gap-2"
                            >
                              {/* Select Type: Video or Image */}
                              <Select
                                value={item.type}
                                onValueChange={(value) =>
                                  handleContentTypeChange(index, value)
                                }
                              >
                                <SelectTrigger className="w-32">
                                  <SelectValue placeholder="Select Type" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="video">Video</SelectItem>
                                  <SelectItem value="image">Image</SelectItem>
                                </SelectContent>
                              </Select>

                              {/* Conditional Rendering based on Content Type */}
                              {item.type === 'video' ? (
                                <Input
                                  type="text"
                                  placeholder="Enter video link"
                                  value={
                                    typeof item.value === 'string'
                                      ? item.value
                                      : ''
                                  }
                                  onChange={(e) =>
                                    handleContentValueChange(
                                      index,
                                      e.target.value
                                    )
                                  }
                                />
                              ) : (
                                // input image file section
                                <div className="flex w-full items-center gap-2">
                                  <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                      handleContentValueChange(
                                        index,
                                        e.target.files?.[0] || ''
                                      )
                                    }
                                  />
                                  {item.value && (
                                    <img
                                      src={
                                        typeof item.value === 'string'
                                          ? item.value // Use existing image URL
                                          : URL.createObjectURL(item.value) // Use new image file
                                      }
                                      alt="Uploaded"
                                      className="h-10 w-16 object-cover"
                                    />
                                  )}
                                </div>
                              )}
                              <Button
                                type="button"
                                onClick={handleAddContent}
                                className="px-3 text-white hover:bg-green-500"
                              >
                                +
                              </Button>
                              {contentItems.length > 1 && (
                                <Button
                                  type="button"
                                  onClick={() => handleRemoveContent(index)}
                                  className="bg-gray-400 px-3 text-white hover:bg-red-500"
                                >
                                  -
                                </Button>
                              )}
                            </div>
                          ))}
                        </div>
                      </form>
                    </CardContent>
                    <CardContent>
                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(handleSubmit)}
                          className="space-y-8"
                        >
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}

                          <div className="space-y-1">
                            <Label htmlFor="name">Title</Label>
                            <Input
                              name="title"
                              placeholder="Enter your Title"
                              value={(jData as IFeaturedStories)?.title || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Slug</Label>
                            <Input
                              name="slug"
                              placeholder="Enter your Slug"
                              value={(jData as IFeaturedStories)?.slug || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Sequence</Label>
                            <Input
                              name="sequence"
                              placeholder="Enter your Sequence"
                              value={
                                (jData as IFeaturedStories)?.sequence || ''
                              }
                              type="number"
                              onChange={handleInputChange}
                            />
                          </div>

                          <div className="">
                            <div className="space-x-2 space-y-1">
                              <Checkbox
                                checked={(jData as IFeaturedStories)?.readMore}
                                // onCheckedChange={handleToggle}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'readMore',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                              <Label htmlFor="name">Read More</Label>
                            </div>
                            <div className="space-x-2 space-y-1">
                              <Checkbox
                                checked={(jData as IFeaturedStories)?.media}
                                // onCheckedChange={handleToggle}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'media',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                              <Label htmlFor="name">Media</Label>
                            </div>
                            <div className="space-x-2 space-y-1">
                              <Checkbox
                                checked={(jData as IFeaturedStories)?.interview}
                                // onCheckedChange={handleToggle}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'interview',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                              <Label htmlFor="name">Interview</Label>
                            </div>
                            <div className="space-x-2 space-y-1">
                              <Checkbox
                                checked={
                                  (jData as IFeaturedStories)
                                    ?.collabrativeProgram
                                }
                                // onCheckedChange={handleToggle}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'collabrativeProgram',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                              <Label htmlFor="name">Collabrative Program</Label>
                            </div>
                          </div>

                          <FormItem className="space-y-3">
                            <FormLabel>Featured Image</FormLabel>
                            <FileUploader
                              value={thumbnailImage ? [thumbnailImage] : []}
                              onValueChange={(newFiles: any) => {
                                setThumbnailImage(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'thumbnailImage',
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
                              {typeof (jData as IFeaturedStories)
                                ?.thumbnailImage === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (jData as IFeaturedStories)
                                          ?.thumbnailImage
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
                            required={true}
                            placeholder="Enter your Meta Title "
                            value={(jData as IFeaturedStories)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            required={true}
                            placeholder="Enter your Meta Description "
                            value={(jData as IFeaturedStories)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta Keyword"
                            required={true}
                            placeholder="Enter your Meta Keyword "
                            value={(jData as IFeaturedStories)?.metaKeyword}
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={
                                (jData as IFeaturedStories)?.customCode || ''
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
                              {typeof (jData as IFeaturedStories)?.seoImage ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (jData as IFeaturedStories)?.seoImage
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </TabsContent>
                {/* Web Tab Content */}
                <TabsContent value="web">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-center gap-5">
                      <CardTitle>FEATURED STORIES LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IFeaturedStories)?.web?.active}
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
                                value={
                                  (jData as IFeaturedStories)?.web?.title?.en ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.shortDescription.en"
                                label="Short Description"
                                value={
                                  (jData as IFeaturedStories)?.web
                                    ?.shortDescription?.en || ''
                                }
                                required={false}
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
                                  (jData as IFeaturedStories)?.web?.description
                                    ?.en || ''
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
                                value={
                                  (jData as IFeaturedStories)?.web?.title?.hi ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.shortDescription.hi"
                                label="Short Description"
                                value={
                                  (jData as IFeaturedStories)?.web
                                    ?.shortDescription?.hi || ''
                                }
                                required={false}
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
                                  (jData as IFeaturedStories)?.web?.description
                                    ?.hi || ''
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
                      <CardTitle>FEATURED STORIES LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IFeaturedStories)?.app?.active}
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
                                value={
                                  (jData as IFeaturedStories)?.app?.title?.en ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.shortDescription.en"
                                label="Short Description"
                                value={
                                  (jData as IFeaturedStories)?.app
                                    ?.shortDescription?.en || ''
                                }
                                required={false}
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
                                  (jData as IFeaturedStories)?.app?.description
                                    ?.en || ''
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
                                value={
                                  (jData as IFeaturedStories)?.app?.title?.hi ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.shortDescription.hi"
                                label="Short Description"
                                value={
                                  (jData as IFeaturedStories)?.app
                                    ?.shortDescription?.hi || ''
                                }
                                required={false}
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
                                  (jData as IFeaturedStories)?.app?.description
                                    ?.hi || ''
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
          <Button type="submit" onClick={(e: any) => handleSubmit(e)}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
