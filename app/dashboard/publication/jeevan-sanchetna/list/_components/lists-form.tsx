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
  addEditJeevanSanchetnaList,
  fetchSingleJeevanSanchetnaList,
  IJeevanSanchetna,
  updateJeevanSanchetnaListData
} from '@/redux/slices/publication/jeevanSanchetnaSlice';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter(); // Ref for file input

  const {
    singleJeevanSanchetnaState: { addEditLoading, data: jData }
  } = useAppSelector((state) => state.jeevansanchetna);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleJeevanSanchetnaList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateJeevanSanchetnaListData({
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
    const requiredFields: (keyof IJeevanSanchetna)[] = [
      'name',
      'mrp',
      'selling_price'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(jData as IJeevanSanchetna)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IJeevanSanchetna]?: string } = {
        name: 'Name'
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
      dispatch(addEditJeevanSanchetnaList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/publication/jeevan-sanchetna/list');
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
            Jeevan Sanchetna List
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
                    GENERAL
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
                          <CustomTextField
                            name="name"
                            // control={form.control}
                            label="Name"
                            required={true}
                            placeholder="Enter your Jeevan Sanchetna List Name"
                            value={(jData as IJeevanSanchetna)?.name}
                            onChange={handleInputChange}
                          />
                          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <CustomTextField
                              name="mrp"
                              // control={form.control}
                              label="Maximum Retail Price"
                              required={true}
                              placeholder="Enter your Magazine MRP"
                              value={(jData as IJeevanSanchetna)?.mrp}
                              type="number"
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="selling_price"
                              // control={form.control}
                              label="Selling Price"
                              required={true}
                              placeholder="Enter your Magazine Selling Price"
                              type="number"
                              value={(jData as IJeevanSanchetna)?.selling_price}
                              onChange={handleInputChange}
                            />
                          </div>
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
                              {typeof (jData as IJeevanSanchetna)
                                ?.thumbnail_image === 'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (jData as IJeevanSanchetna)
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
                      <CardTitle>JEEVAN SANCHETNA LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IJeevanSanchetna)?.web?.active}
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
                                  (jData as IJeevanSanchetna)?.web?.title?.en ||
                                  ''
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
                                  (jData as IJeevanSanchetna)?.web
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
                                  (jData as IJeevanSanchetna)?.web?.description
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
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.button_text.en"
                                label="Button Text"
                                value={
                                  (jData as IJeevanSanchetna)?.web?.button_text
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.button_text.en',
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
                                  (jData as IJeevanSanchetna)?.web?.title?.hi ||
                                  ''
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
                                  (jData as IJeevanSanchetna)?.web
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
                                  (jData as IJeevanSanchetna)?.web?.description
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
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.button_text.hi"
                                label="Button Text"
                                value={
                                  (jData as IJeevanSanchetna)?.web?.button_text
                                    ?.hi || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.button_text.hi',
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
                      <CardTitle>JEEVAN SANCHETNA LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(jData as IJeevanSanchetna)?.app?.active}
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
                                  (jData as IJeevanSanchetna)?.app?.title?.en ||
                                  ''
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
                                  (jData as IJeevanSanchetna)?.app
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
                                  (jData as IJeevanSanchetna)?.app?.description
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
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.button_text.en"
                                label="Button Text"
                                value={
                                  (jData as IJeevanSanchetna)?.app?.button_text
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.button_text.en',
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
                                  (jData as IJeevanSanchetna)?.app?.title?.hi ||
                                  ''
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
                                  (jData as IJeevanSanchetna)?.app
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
                                  (jData as IJeevanSanchetna)?.app?.description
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
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.button_text.hi"
                                label="Button Text"
                                value={
                                  (jData as IJeevanSanchetna)?.app?.button_text
                                    ?.hi || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.button_text.hi',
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
