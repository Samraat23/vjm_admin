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
  addEditWisdomPodcastEpisodeList,
  fetchSingleWisdomPodcastEpisodeList,
  fetchWisdomCategoryList,
  fetchWisdomPodcastAlbumList,
  IWisdomPodcastEpisode,
  updateWisdomPodcastEpisodeData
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
import CustomAudioFileUploader from '@/utils/CustomAudioFileUploader';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleWisdomCategoryState: { data: cData = [] },
    wisdomCategoryList: { data: categoryList = [] },
    wisdomPodcastAlbumList: { data: podcastAlbumList = [] },
    singleWisdomPodcastEpisode: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.wisdom);

  const {
    tagListState: {
      loading: tagListLoading,
      data: tagsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);
  const [files, setFiles] = React.useState<File[]>([]);
  const [bannerImage, setBannerImage] = React.useState<File | null>(null);
  const [logoImage, setLogoImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [audioFile, setAudioFile] = React.useState<File | null>(null);

  const contentSubType = ['audio', 'video'];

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

  // useEffect for Fetching the Dropdown data
  useEffect(() => {
    dispatch(fetchWisdomPodcastAlbumList());
  }, []);

  const form = useForm();

  useEffect(() => {
    if (!entityId) {
      const title = (wData as IWisdomPodcastEpisode)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateWisdomPodcastEpisodeData({ ['slug']: generatedSlug }));
      }
    }
  }, [(wData as IWisdomPodcastEpisode)?.title, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleWisdomPodcastEpisodeList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateWisdomPodcastEpisodeData({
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
    const requiredFields: (keyof IWisdomPodcastEpisode)[] = [
      'title',
      'slug',
      'content_type'
    ];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IWisdomPodcastEpisode)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IWisdomPodcastEpisode]?: string } = {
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
      dispatch(addEditWisdomPodcastEpisodeList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push('/dashboard/wisdom/podcast/list');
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

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly Event List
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
                    {/* <TabsTrigger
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
                    </TabsTrigger> */}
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
                              placeholder="Enter your monthly event title"
                              value={(wData as IWisdomPodcastEpisode)?.title}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(wData as IWisdomPodcastEpisode)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="shortDescription"
                              // control={form.control}
                              label="Short Description"
                              required={true}
                              placeholder="Enter your Wisdom Podcast Episode Short Description"
                              value={
                                (wData as IWisdomPodcastEpisode)
                                  ?.shortDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={
                                (wData as IWisdomPodcastEpisode)?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="eventLocation"
                              // control={form.control}
                              label="Event Location"
                              placeholder="Enter event location"
                              value={
                                (wData as IWisdomPodcastEpisode)?.metaTitle
                              }
                              onChange={handleInputChange}
                            />

                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="createdAt"
                                  // control={form.control}
                                  label="Event Start Date & Time"
                                  type="datetime-local"
                                  value={
                                    (wData as IWisdom)?.createdAt
                                      ? new Date((wData as IWisdom).createdAt)
                                          .toISOString()
                                          .split('T')[0]
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="createdAt"
                                  // control={form.control}
                                  label="Event End Date"
                                  type="datetime-local"
                                  value={
                                    (wData as IWisdom)?.createdAt
                                      ? new Date((wData as IWisdom).createdAt)
                                          .toISOString()
                                          .split('T')[0]
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                            {/* <div className='grid grid-cols-2 gap-4'>
                              <div className='grid-cols-1'>
                                <CustomTextField
                                  name="eventTime"
                                  // control={form.control}
                                  label="Event Start Time"
                                  type="time"
                                  placeholder="Enter event time"
                                  value={
                                    (wData as IWisdomPodcastEpisode)?.metaTitle
                                  }
                                  onChange={handleInputChange}
                                />

                              </div>
                              <div className='grid-cols-1'>
                                <CustomTextField
                                  name="eventTime"
                                  // control={form.control}
                                  label="Event End Time"
                                  type="time"
                                  placeholder="Enter event time"
                                  value={
                                    (wData as IWisdomPodcastEpisode)?.metaTitle
                                  }
                                  onChange={handleInputChange}
                                />

                              </div>
                            </div> */}

                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={
                                (wData as IWisdomPodcastEpisode)?.metaTitle
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={
                                (wData as IWisdomPodcastEpisode)
                                  ?.metaDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (wData as IWisdomPodcastEpisode)
                                  ?.metaKeywords || ''
                              }
                              onChange={handleInputChange}
                            />
                            <Tabs
                              defaultValue="English"
                              className="mt-4 w-full"
                            >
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
                                  <CustomTextField
                                    name="eventLocation"
                                    // control={form.control}
                                    label="Event Location"
                                    placeholder="Enter event location"
                                    value={
                                      (wData as IWisdomPodcastEpisode)
                                        ?.metaTitle
                                    }
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>

                              <TabsContent value="Hindi">
                                <>
                                  <CustomTextField
                                    name="eventLocation"
                                    // control={form.control}
                                    label="Event Location"
                                    placeholder="Enter event location"
                                    value={
                                      (wData as IWisdomPodcastEpisode)
                                        ?.metaTitle
                                    }
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>
                            </Tabs>
                          </form>
                        </Form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>MONTHLY EVENT WEB STATUS</CardTitle>
                        <Switch
                          className="!m-0"
                          checked={
                            (wData as IWisdomPodcastEpisode)?.web?.active
                          }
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
                          {(wData as IWisdomPodcastEpisode)?.content_type
                            ?.audio ||
                          (wData as IWisdomPodcastEpisode)?.content_type
                            ?.video ? (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  Content Type{' '}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio
                                    ? 'Audio'
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio &&
                                  (wData as IWisdomPodcastEpisode)?.content_type
                                    ?.video
                                    ? ' & '
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.video
                                    ? 'Video'
                                    : ''}{' '}
                                  is Checked
                                </h1>
                                <CardTitle>WEB-ENGLISH</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.web
                                        ?.title?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="web.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.web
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
                                      (wData as IWisdomPodcastEpisode)?.web
                                        ?.description?.en || ''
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
                          ) : (
                            <h1 className="m-5 p-5 text-center font-bold">
                              Select the Content Type First To Fill the Content
                              Details
                            </h1>
                          )}
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          {(wData as IWisdomPodcastEpisode)?.content_type
                            ?.audio ||
                          (wData as IWisdomPodcastEpisode)?.content_type
                            ?.video ? (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  Content Type{' '}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio
                                    ? 'Audio'
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio &&
                                  (wData as IWisdomPodcastEpisode)?.content_type
                                    ?.video
                                    ? ' & '
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.video
                                    ? 'Video'
                                    : ''}{' '}
                                  is Checked
                                </h1>
                                <CardTitle>WEB-HINDI</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.web
                                        ?.title?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="web.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.web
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
                                      (wData as IWisdomPodcastEpisode)?.web
                                        ?.description?.hi || ''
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
                          ) : (
                            <h1 className="m-5 p-5 text-center font-bold">
                              Select the Content Type First To Fill the Content
                              Details
                            </h1>
                          )}
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="app">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle className="">
                          MONTHLY EVENT APP STATUS
                        </CardTitle>
                        <Switch
                          className="!m-0"
                          checked={
                            (wData as IWisdomPodcastEpisode)?.app?.active
                          }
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
                          {(wData as IWisdomPodcastEpisode)?.content_type
                            ?.audio ||
                          (wData as IWisdomPodcastEpisode)?.content_type
                            ?.video ? (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  Content Type{' '}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio
                                    ? 'Audio'
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio &&
                                  (wData as IWisdomPodcastEpisode)?.content_type
                                    ?.video
                                    ? ' & '
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.video
                                    ? 'Video'
                                    : ''}{' '}
                                  is Checked
                                </h1>
                                <CardTitle>APP-ENGLISH</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.app
                                        ?.title?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="app.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.app
                                        ?.shortDescription?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <CustomTextEditor
                                    name="app.description.en"
                                    label="Description"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.app
                                        ?.description?.en || ''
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
                          ) : (
                            <h1 className="m-5 p-5 text-center font-bold">
                              Select the Content Type First To Fill the Content
                              Details
                            </h1>
                          )}
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          {(wData as IWisdomPodcastEpisode)?.content_type
                            ?.audio ||
                          (wData as IWisdomPodcastEpisode)?.content_type
                            ?.video ? (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  Content Type{' '}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio
                                    ? 'Audio'
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.audio &&
                                  (wData as IWisdomPodcastEpisode)?.content_type
                                    ?.video
                                    ? ' & '
                                    : ''}
                                  {(wData as IWisdomPodcastEpisode)
                                    ?.content_type?.video
                                    ? 'Video'
                                    : ''}{' '}
                                  is Checked
                                </h1>
                                <CardTitle>APP-HINDI</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.app
                                        ?.title?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="app.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    value={
                                      (wData as IWisdomPodcastEpisode)?.app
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
                                      (wData as IWisdomPodcastEpisode)?.app
                                        ?.description?.hi || ''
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
                          ) : (
                            <h1 className="m-5 p-5 text-center font-bold">
                              Select the Content Type First To Fill the Content
                              Details
                            </h1>
                          )}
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
