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
  addEditPressReleaseList,
  fetchSinglePressReleaseList,
  IPressRelease,
  updatePressReleaseListData
} from '@/redux/slices/news/pressReleaseSlice';
import { Checkbox } from '@/components/ui/checkbox';
import slugify from 'slugify';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter(); // Ref for file input

  const {
    singlePressReleaseState: { data: jData }
  } = useAppSelector((state) => state.pressrelease);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePressReleaseList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (!entityId) {
      const title = (jData as IPressRelease)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updatePressReleaseListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(jData as IPressRelease)?.title, entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePressReleaseListData({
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
    const requiredFields: (keyof IPressRelease)[] = [
      'metaTitle',
      'metaDescription',
      'metaKeyword'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(jData as IPressRelease)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPressRelease]?: string } = {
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
      dispatch(addEditPressReleaseList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            setSeoImage(null);
            router.push('/dashboard/news/pressRelease');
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
            Press Release List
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
                              value={(jData as IPressRelease)?.title || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Slug</Label>
                            <Input
                              name="slug"
                              placeholder="Enter your Slug"
                              value={(jData as IPressRelease)?.slug || ''}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Sequence</Label>
                            <Input
                              name="sequence"
                              placeholder="Enter your Sequence"
                              value={(jData as IPressRelease)?.sequence || ''}
                              type="number"
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-x-2 space-y-1">
                            <Checkbox
                              checked={(jData as IPressRelease)?.readMore}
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

                          <FormItem className="space-y-3">
                            <FormLabel>Press Image</FormLabel>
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
                              {typeof (jData as IPressRelease)
                                ?.thumbnailImage === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (jData as IPressRelease)?.thumbnailImage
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
                            value={(jData as IPressRelease)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            required={true}
                            placeholder="Enter your Meta Description "
                            value={(jData as IPressRelease)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeyword"
                            // control={form.control}
                            label="Meta Keyword"
                            required={true}
                            placeholder="Enter your Meta Keyword "
                            value={(jData as IPressRelease)?.metaKeyword}
                            onChange={handleInputChange}
                          />
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode"
                              label="Custom Code (Header)"
                              value={(jData as IPressRelease)?.customCode || ''}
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
                              {typeof (jData as IPressRelease)?.seoImage ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (jData as IPressRelease)?.seoImage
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
                      <CardTitle>Press Release LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IPressRelease)?.web?.active}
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
                                  (jData as IPressRelease)?.web?.title?.en || ''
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
                                  (jData as IPressRelease)?.web
                                    ?.shortDescription?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.en"
                                label="Description"
                                value={
                                  (jData as IPressRelease)?.web?.description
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
                                  (jData as IPressRelease)?.web?.title?.hi || ''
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
                                  (jData as IPressRelease)?.web
                                    ?.shortDescription?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.hi"
                                label="Description"
                                value={
                                  (jData as IPressRelease)?.web?.description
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
                      <CardTitle>Press Release LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IPressRelease)?.app?.active}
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
                                  (jData as IPressRelease)?.app?.title?.en || ''
                                }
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
                                  (jData as IPressRelease)?.app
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
                                  (jData as IPressRelease)?.app?.description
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
                                  (jData as IPressRelease)?.app?.title?.hi || ''
                                }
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
                                  (jData as IPressRelease)?.app
                                    ?.shortDescription?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.hi"
                                label="Description"
                                value={
                                  (jData as IPressRelease)?.app?.description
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
