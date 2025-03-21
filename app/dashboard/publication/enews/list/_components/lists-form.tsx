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
  addEditEnewsList,
  fetchSingleEnewsList,
  IEnews,
  updateEnewsListData
} from '@/redux/slices/publication/enewsSlice';
import { fetchPublicationCategoryList } from '@/redux/slices/publication/categorySlice';
import { fetchAuthorList } from '@/redux/slices/publication/authorSlice';
import { fetchPublisherList } from '@/redux/slices/publication/publisherSlice';
import { Loader2, X } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter(); // Ref for file input

  const {
    singleEnewsListState: { addEditLoading, data: bData }
  } = useAppSelector((state) => state.enews);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [downloadFile, setDownloadFile] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleEnewsList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEnewsListData({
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
    const requiredFields: (keyof IEnews)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(bData as IEnews)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEnews]?: string } = {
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
      dispatch(addEditEnewsList(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/publication/enews/list');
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
            Enews List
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
                            name="name"
                            // control={form.control}
                            label="Name"
                            required={true}
                            placeholder="Enter your Enews List title"
                            value={(bData as IEnews)?.name}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="sequence"
                            // control={form.control}
                            label="Sequence"
                            placeholder="Enter your Sequence"
                            type="number"
                            value={(bData as IEnews)?.sequence || ''}
                            onChange={handleInputChange}
                          />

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
                              {typeof (bData as IEnews)?.thumbnail_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IEnews)?.thumbnail_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <FormItem className="space-y-3">
                            <FormLabel>Download File</FormLabel>
                            <FileUploader
                              value={downloadFile ? [downloadFile] : []}
                              onValueChange={(newFiles: any) => {
                                setDownloadFile(newFiles[0] || null);
                                handleInputChange({
                                  target: {
                                    name: 'download_file',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              // onUpload={handleInputChange}
                              accept={{ '/*': [] }}
                              // maxFiles={2}
                              maxSize={1024 * 1024 * 2}
                              // multiple
                            />
                            <>
                              {typeof (bData as IEnews)?.download_file ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (bData as IEnews)?.download_file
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
                      <CardTitle>ENEWS LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(bData as IEnews)?.web?.active}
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
                                value={(bData as IEnews)?.web?.title?.en || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.description.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={(bData as IEnews)?.web?.description?.en}
                                onChange={handleInputChange}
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
                                value={(bData as IEnews)?.web?.title?.hi || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.description.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={(bData as IEnews)?.web?.description?.hi}
                                onChange={handleInputChange}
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
                      <CardTitle>ENEWS LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(bData as IEnews)?.app?.active}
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
                                value={(bData as IEnews)?.app?.title?.en || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.description.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={(bData as IEnews)?.app?.description?.en}
                                onChange={handleInputChange}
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
                                value={(bData as IEnews)?.app?.title?.hi || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.description.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={(bData as IEnews)?.app?.description?.hi}
                                onChange={handleInputChange}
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
