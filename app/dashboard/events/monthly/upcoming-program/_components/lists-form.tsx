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
            Monthly Upcoming Program List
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
                      value="english"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      English
                    </TabsTrigger>
                    <TabsTrigger
                      value="hindi"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      Hindi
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
                                value={
                                  (wData as IWisdomPodcastEpisode)?.title || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Sequence</Label>
                              <Input
                                name="sequence"
                                placeholder="Enter your Sequence"
                                value={
                                  (wData as IWisdomPodcastEpisode)?.sequence ||
                                  ''
                                }
                                type="number"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Link</Label>
                              <Input
                                name="link"
                                placeholder="Enter your program link"
                                value={
                                  (wData as IWisdomPodcastEpisode)?.sequence ||
                                  ''
                                }
                                type="text"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Date Time</Label>
                              <Input
                                name="sequence"
                                placeholder="Enter your Sequence"
                                value={
                                  (wData as IWisdomPodcastEpisode)?.sequence ||
                                  ''
                                }
                                type="datetime-local"
                                onChange={handleInputChange}
                              />
                            </div>
                            {/* </div> */}
                          </form>
                        </Form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="english">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>
                          Monthly Event Upcoming Program English
                        </CardTitle>
                      </CardHeader>
                      <>
                        <CardContent className="space-y-2">
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Name</Label>
                            <Input
                              name="web.title.en"
                              placeholder="Enter your Title"
                              value={
                                (wData as IWisdomPodcastEpisode)?.web?.title
                                  ?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Location</Label>
                            <Input
                              name="web.shortDescription.en"
                              placeholder="Enter your Program Location"
                              // aria-controls={form.control}
                              value={
                                (wData as IWisdomPodcastEpisode)?.web
                                  ?.shortDescription?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Date</Label>
                            <Input
                              name="web.shortDescription.en"
                              placeholder="Enter your Program Date"
                              // aria-controls={form.control}
                              value={
                                (wData as IWisdomPodcastEpisode)?.web
                                  ?.shortDescription?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Time </Label>
                            <Input
                              name="web.shortDescription.en"
                              placeholder="Enter your Program Time"
                              // aria-controls={form.control}
                              value={
                                (wData as IWisdomPodcastEpisode)?.web
                                  ?.shortDescription?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                        </CardContent>
                      </>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="hindi">
                    <Card>
                      <Card>
                        <CardHeader className="flex flex-row items-center justify-center gap-5">
                          <CardTitle>
                            Monthly Event Upcoming Program Hindi
                          </CardTitle>
                        </CardHeader>
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Name</Label>
                              <Input
                                name="web.title.en"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IWisdomPodcastEpisode)?.web?.title
                                    ?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Location</Label>
                              <Input
                                name="web.shortDescription.en"
                                placeholder="Enter your Program Location"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdomPodcastEpisode)?.web
                                    ?.shortDescription?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Date</Label>
                              <Input
                                name="web.shortDescription.en"
                                placeholder="Enter your Program Date"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdomPodcastEpisode)?.web
                                    ?.shortDescription?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Time </Label>
                              <Input
                                name="web.shortDescription.en"
                                placeholder="Enter your Program Time"
                                // aria-controls={form.control}
                                value={
                                  (wData as IWisdomPodcastEpisode)?.web
                                    ?.shortDescription?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </>
                      </Card>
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
