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
  IAuthor,
  updateAuthor
} from '@/redux/slices/authorSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';

const Page = () => {
  const dispatch = useAppDispatch();
  const {
    authorState: { data: cData = [] }
  } = useAppSelector((state) => state.author);

  const [deskBannerImage, setDeskBannerImage] = useState<File | null>(null);

  useEffect(() => {
    dispatch(fetchAuthor(null));
  }, []);

  const form = useForm({
    defaultValues: {
      name: '',
      slug: '',
      description: ''
    }
  });

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateAuthor({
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
    console.log('Stary');
    const requiredFields: (keyof IAuthor)[] = ['name', 'slug', 'description'];

    // Find missing fields
    const missingFields = requiredFields.filter(
      (field) => !cData || !(cData as IAuthor)[field]
    );

    if (missingFields.length > 0) {
      const missingFieldLabels = missingFields.join(', ');
      toast.error(`Please fill the required fields: ${missingFieldLabels}`);
      return;
    }
    try {
      dispatch(addEditAuthor(null)).then((response: any) => {
        if (!response?.error) {
          setDeskBannerImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something went wrong!');
    }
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
                      {typeof (cData as IAuthor)?.banner_image === 'string' && (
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
                          name="name.en"
                          placeholder="Enter Author Name"
                          value={(cData as IAuthor)?.name.en}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>Slug</Label>
                        <Input
                          name="slug.en"
                          placeholder="Enter Slug"
                          value={(cData as IAuthor)?.slug.en}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <CustomTextEditor
                          name="description.en"
                          label="Full Description"
                          value={(cData as IAuthor)?.description?.en || ''}
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'description.en',
                                value: value,
                                type: 'text'
                              }
                            })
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
                          name="name.hi"
                          placeholder="Enter Author Name"
                          value={(cData as IAuthor)?.name.hi}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>Slug</Label>
                        <Input
                          name="slug.hi"
                          placeholder="Enter Slug"
                          value={(cData as IAuthor)?.slug.hi}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <CustomTextEditor
                          name="description.hi"
                          label="Full Description"
                          value={(cData as IAuthor)?.description?.hi || ''}
                          onChange={(value) =>
                            handleInputChange({
                              target: {
                                name: 'description.hi',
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
            </form>
          </Form>
        </CardContent>

        <CardFooter className="flex justify-center">
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
};

export default Page;
