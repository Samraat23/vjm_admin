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
  addEditWisdomPodcastAlbumList,
  fetchSingleWisdomPodcastAlbum,
  fetchWisdomCategoryList,
  IWisdomPodcastAlbum,
  updateWisdomPodcastAlbumData
} from '@/redux/slices/wisdomSlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomDropdown from '@/utils/CustomDropdown';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function MainItemsForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleWisdomPodastAlbumState: { loading, data: cData = [] },
    wisdomCategoryList: {
      loading: wisdomCategoryLoading,
      data: categoryList = []
      //   pagination: { totalCount }
    },
    singleWisdomListState: { data: wData }
  } = useAppSelector((state) => state.wisdom);
  const {
    tagListState: {
      loading: tagListLoading,
      data: tagsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [trailerThumbnailImage, setTrailerThumbnailImage] =
    React.useState<File | null>(null);

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];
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

  const form = useForm();

  useEffect(() => {
    const title = (cData as IWisdomPodcastAlbum)?.title;
    if (title) {
      const generatedSlug = slugify(title, {
        lower: true,
        strict: true,
        trim: true
      });
      dispatch(updateWisdomPodcastAlbumData({ ['slug']: generatedSlug }));
    }
  }, [(cData as IWisdomPodcastAlbum)?.title]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleWisdomPodcastAlbum(entityId));
    }
  }, [entityId]);

  console.log('The cData value is:', cData);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateWisdomPodcastAlbumData({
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
    const requiredFields: (keyof IWisdomPodcastAlbum)[] = ['title', 'slug'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IWisdomPodcastAlbum)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IWisdomPodcastAlbum]?: string } = {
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
      dispatch(addEditWisdomPodcastAlbumList(entityId || null)).then(
        (response: any) => {
          console.log('The response value is:', response);
          if (!response?.error) {
            router.push('/dashboard/wisdom/podcast/album');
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
            Yugrishi Pooja Main Items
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
                      name="name"
                      // control={form.control}
                      label="Name"
                      required={true}
                      placeholder="Enter Your Yugrishi Pooja Main Item Name "
                      value={(cData as IWisdomPodcastAlbum)?.title}
                      onChange={handleInputChange}
                    />

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-muted-foreground">
                        Sub Items :
                      </label>
                      <RadioGroup
                        className="flex space-x-4"
                        value={(cData as IWisdomPodcastAlbum)?.title || ''}
                        onValueChange={(value: 'image' | 'text') =>
                          handleInputChange({
                            target: {
                              name: 'quotes_content',
                              value: value
                            }
                          })
                        }
                      >
                        <label className="flex cursor-pointer items-center space-x-2">
                          <RadioGroupItem value="yes" />
                          <span>Yes</span>
                        </label>
                        <label className="flex cursor-pointer items-center space-x-2">
                          <RadioGroupItem value="no" />
                          <span>No</span>
                        </label>
                      </RadioGroup>
                    </div>
                    <h1 className="text-sm text-red-600">
                      If Sub Type is No Then Render the Price Field
                    </h1>
                    <CustomTextField
                      name="price"
                      // control={form.control}
                      label="Price"
                      type="number"
                      required={true}
                      placeholder="Enter the Price Value of Main Items "
                      value={(cData as IWisdomPodcastAlbum)?.title}
                      onChange={handleInputChange}
                    />
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>YUGRISHI POOJA MAIN ITEMS DETAILS</CardTitle>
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
                            <CardTitle>ENGLISH CONTENT</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="trailer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IWisdomPodcastAlbum)?.trailer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="shortDescription">
                                Short Description
                              </Label>
                              <Input
                                name="trailer.by.en"
                                placeholder="Enter Yugrishi Pooja Main Items Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IWisdomPodcastAlbum)?.trailer?.by
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="general_prayer_content.article.article_content"
                                label="Description"
                                placeholder="Write Something Here..."
                                value={
                                  (wData as IWisdomPodcastAlbum)?.trailer?.by
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'general_prayer_content.article.article_content',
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
                            <CardTitle>HINDI CONTENT</CardTitle>
                          </CardHeader>

                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="trailer.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (cData as IWisdomPodcastAlbum)?.trailer?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="shortDescription">
                                Short Description
                              </Label>
                              <Input
                                name="trailer.by.en"
                                placeholder="Enter Yugrishi Pooja Main Items Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IWisdomPodcastAlbum)?.trailer?.by
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="general_prayer_content.article.article_content"
                                label="Description"
                                placeholder="Write Something Here..."
                                value={
                                  (wData as IWisdomPodcastAlbum)?.trailer?.by
                                    ?.en || ''
                                }
                                required={false}
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'general_prayer_content.article.article_content',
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
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
