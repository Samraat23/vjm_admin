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
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import { IMonthlySubEvent } from '@/redux/slices/events/monthly/monthlySubEventSlice';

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
  const [bannerImage, setBannerImage] = React.useState<File | null>(null);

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

  useEffect(() => {
    if (!entityId) {
      const name = (wData as IMonthlySubEvent)?.name;
      if (name) {
        const generatedSlug = slugify(name, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateMonthlyEventListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(wData as IMonthlySubEvent)?.name, entityId]);

  // useEffect for Fetching the Dropdown data
  useEffect(() => {
    dispatch(fetchWisdomPodcastAlbumList());
  }, []);

  const form = useForm();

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
            Monthly Sub Events List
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
                              placeholder="Enter your monthly sub event name"
                              value={(wData as IMonthlySubEvent)?.name}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(wData as IMonthlySubEvent)?.slug}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="shortDescription"
                              // control={form.control}
                              label="Short Description"
                              required={true}
                              placeholder="Enter your Wisdom Podcast Episode Short Description"
                              value={
                                (wData as IMonthlySubEvent)?.shortDescription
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
                                (wData as IMonthlySubEvent)?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="link"
                              // control={form.control}
                              label="Link"
                              placeholder="Enter your sub event/program link"
                              type="number"
                              value={
                                (wData as IMonthlySubEvent)?.sequence || ''
                              }
                              onChange={handleInputChange}
                            />
                            <div className="grid grid-cols-2 gap-4">
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="startDateTime"
                                  // control={form.control}
                                  label="Event Start Date & Time"
                                  type="datetime-local"
                                  value={
                                    (wData as IMonthlySubEvent)?.startDateTime
                                      ? new Date(
                                          (
                                            wData as IMonthlySubEvent
                                          ).startDateTime
                                        )
                                          .toISOString()
                                          .split('T')[0]
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                              <div className="grid-cols-1">
                                <CustomTextField
                                  name="endDateTime"
                                  // control={form.control}
                                  label="Event End Date"
                                  type="datetime-local"
                                  value={
                                    (wData as IMonthlySubEvent)?.endDateTime
                                      ? new Date(
                                          (
                                            wData as IMonthlySubEvent
                                          ).endDateTime
                                        )
                                          .toISOString()
                                          .split('T')[0]
                                      : ''
                                  }
                                  onChange={handleInputChange}
                                />
                              </div>
                            </div>
                            <CustomTextField
                              name="metaTitle"
                              // control={form.control}
                              label="Meta Title"
                              placeholder="Enter your Meta Title"
                              value={(wData as IMonthlySubEvent)?.metaTitle}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaDescription"
                              // control={form.control}
                              label="Meta Description"
                              placeholder="Enter your Meta Description"
                              value={
                                (wData as IMonthlySubEvent)?.metaDescription
                              }
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="metaKeywords"
                              // control={form.control}
                              label="Meta keywords"
                              placeholder="Enter your Meta Keywords"
                              value={
                                (wData as IMonthlySubEvent)?.metaKeywords || ''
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
                                    name="eventLocation.en"
                                    // control={form.control}
                                    label="Event Title English"
                                    placeholder="Enter Event Title English"
                                    value={
                                      (wData as IMonthlySubEvent)?.eventLocation
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="eventLocation.en"
                                    // control={form.control}
                                    label="Event Date English"
                                    placeholder="Enter Event Date English"
                                    value={
                                      (wData as IMonthlySubEvent)?.eventLocation
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="eventLocation.en"
                                    // control={form.control}
                                    label="Event Time English"
                                    placeholder="Enter Event Time English"
                                    value={
                                      (wData as IMonthlySubEvent)?.eventLocation
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                  <CustomTextField
                                    name="eventLocation.en"
                                    // control={form.control}
                                    label="Event Location"
                                    placeholder="Enter event location"
                                    value={
                                      (wData as IMonthlySubEvent)?.eventLocation
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>

                              <TabsContent value="Hindi">
                                <>
                                  <CustomTextField
                                    name="eventLocation.hi"
                                    // control={form.control}
                                    label="Event Location"
                                    placeholder="Enter event location"
                                    value={
                                      (wData as IMonthlySubEvent)?.eventLocation
                                        ?.hi || ''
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
