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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { fetchPoojaCategoryList } from '@/redux/slices/yugrishi_pooja_center/categorySlice';
import {
  addEditPoojaEventList,
  fetchSinglePoojaEventList,
  IPoojaEvent,
  updatePoojaEventListData
} from '@/redux/slices/yugrishi_pooja_center/eventSlice';
import { fetchPoojaList } from '@/redux/slices/yugrishi_pooja_center/poojaListSlice';
import moment from 'moment';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    poojaList: {
      loading: poojaListLoading,
      data: poojaList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaList);

  const {
    singlePoojaEventListState: {
      addEditLoading,
      loading: poojaEventListLoading,
      data: cData = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.poojaEventList);

  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  // Code for the Single Selection on Search For Pooja DropDown
  const [poojaQuery, setPoojaQuery] = React.useState<string>('');
  // Debounced function for searching Pooja List
  const debouncedSearchPoojaList = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchPoojaList({ field: 'title', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchPoojaList = (inputValue: string) => {
    setPoojaQuery(inputValue);
    debouncedSearchPoojaList(inputValue);
  };

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaEventList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaEventListData({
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
    const requiredFields: (keyof IPoojaEvent)[] = ['title'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaEvent]?: string } = {
        title: 'Title'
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
      dispatch(addEditPoojaEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/pooja/events');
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
  console.log('The Event Data value is:', cData as IPoojaEvent);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Yugrishi Pooja Event List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(handleSubmit)}
                    className="w-full space-y-8"
                  >
                    {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                    <CustomTextField
                      name="title"
                      // control={form.control}
                      label="Title"
                      required={true}
                      placeholder="Enter your Yugrishi Pooja Event Title"
                      value={(cData as IPoojaEvent)?.title}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="sequence"
                      // control={form.control}
                      label="Sequence"
                      placeholder="Enter your Sequence"
                      type="number"
                      value={(cData as IPoojaEvent)?.sequence || ''}
                      onChange={handleInputChange}
                    />
                    <CustomTextField
                      name="dateTime"
                      // control={form.control}
                      label="Event Date & Time"
                      placeholder="Enter your Sequence"
                      type="datetime-local"
                      value={
                        (cData as IPoojaEvent)?.dateTime
                          ? moment((cData as IPoojaEvent).dateTime).format(
                              'YYYY-MM-DDTHH:mm'
                            ) // Convert UTC to local
                          : ''
                      }
                      onChange={handleInputChange}
                    />
                    <CustomReactSelect
                      options={poojaQuery ? poojaList : []}
                      label="Select Yugrishi Pooja "
                      getOptionLabel={(option) => option.title}
                      getOptionValue={(option) => option._id}
                      placeholder="Select Yugrishi Pooja List"
                      onInputChange={handleSearchPoojaList}
                      onChange={(e: any) =>
                        handleInputChange({
                          target: { name: 'pooja', value: e }
                        })
                      }
                      value={(cData as IPoojaEvent)?.pooja || []}
                    />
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
                        {typeof (cData as IPoojaEvent)?.desk_banner_image ===
                          'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IPoojaEvent)?.desk_banner_image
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
                        {typeof (cData as IPoojaEvent)?.mob_banner_image ===
                          'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IPoojaEvent)?.mob_banner_image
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
                        {typeof (cData as IPoojaEvent)?.thumbnail_image ===
                          'string' && (
                          <>
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (cData as IPoojaEvent)?.thumbnail_image
                                }
                              />
                            </div>
                          </>
                        )}
                      </>
                    </FormItem>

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
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>ENGLISH CONTENT</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="content.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPoojaEvent)?.content?.title?.en ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="content.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaEvent)?.content
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.description.en"
                                label="Description"
                                value={
                                  (cData as IPoojaEvent)?.content?.description
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Event Location</Label>
                              <Input
                                name="content.location.en"
                                placeholder="Enter your Event Location"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaEvent)?.content?.location?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <Card>
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>HINDI CONTENT</CardTitle>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="content.title.hi"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IPoojaEvent)?.content?.title?.hi ||
                                  ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="content.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaEvent)?.content
                                    ?.shortDescription?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.description.hi"
                                label="Description"
                                value={
                                  (cData as IPoojaEvent)?.content?.description
                                    ?.hi || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Event Location</Label>
                              <Input
                                name="content.location.hi"
                                placeholder="Enter your Event Location"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaEvent)?.content?.location?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </Card>
                      </TabsContent>
                    </Tabs>
                  </form>
                </Form>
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
