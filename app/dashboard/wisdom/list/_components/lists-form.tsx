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
  addEditWisdomList,
  fetchSingleWisdomList,
  fetchWisdomCategoryList,
  IWisdom,
  IWisdomCategory,
  updateWisdomListData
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
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleWisdomCategoryState: { loading, data: cData = [] },
    wisdomCategoryList: {
      loading: wisdomCategoryLoading,
      data: categoryList = []
      //   pagination: { totalCount }
    },
    singleWisdomListState: { addEditLoading, data: wData }
  } = useAppSelector((state) => state.wisdom);

  const {
    tagListState: {
      loading: tagListLoading,
      data: tagsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);
  const [quoteType, setQuoteType] = React.useState<'image' | 'text' | null>(
    null
  );
  const [bannerImage, setBannerImage] = React.useState<File | null>(null);
  const [logoImage, setLogoImage] = React.useState<File | null>(null);
  const [seoImage, setSeoImage] = React.useState<File | null>(null);
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
  const [articleBannerImage, setArticleBannerImage] =
    React.useState<File | null>(null);
  const [articleThumbnailImage, setArticleThumbnailImage] =
    React.useState<File | null>(null);
  const [videoBannerImage, setVideoBannerImage] = React.useState<File | null>(
    null
  );
  const [videoThumbnailImage, setVideoThumbnailImage] =
    React.useState<File | null>(null);
  const [audioBannerImage, setAudioBannerImage] = React.useState<File | null>(
    null
  );
  const [webQuoteEngImage, setWebQuoteEngImage] = React.useState<File | null>(
    null
  );
  const [webQuoteHiImage, setWebQuoteHiImage] = React.useState<File | null>(
    null
  );
  const [appQuoteEngImage, setAppQuoteEngImage] = React.useState<File | null>(
    null
  );
  const [appQuoteHiImage, setAppQuoteHiImage] = React.useState<File | null>(
    null
  );
  const [audioThumbnailImage, setAudioThumbnailImage] =
    React.useState<File | null>(null);
  const [audioFile, setAudioFile] = React.useState<File | null>(null);
  const [jaagoBannerImage, setJaagoBannerImage] = React.useState<File | null>(
    null
  );
  const [jaagoThumbnailImage, setJaagoThumbnailImage] =
    React.useState<File | null>(null);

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

  const contentSubType = ['article', 'video', 'audio'];

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  const form = useForm({});

  useEffect(() => {
    if (!entityId) {
      const title = (wData as IWisdom)?.title;
      if (title) {
        const generatedSlug = slugify(title, {
          lower: true,
          strict: true,
          trim: true
        });
        dispatch(updateWisdomListData({ ['slug']: generatedSlug }));
      }
    }
  }, [(wData as IWisdom)?.title, entityId]);

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleWisdomList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateWisdomListData({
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
    const requiredFields: (keyof IWisdom)[] = ['title', 'slug', 'content_type'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IWisdom)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IWisdom]?: string } = {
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
      dispatch(addEditWisdomList(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/wisdom/list');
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
            Wisdom List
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
                            name="title"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter your Wisdom List title"
                            value={(wData as IWisdom)?.title}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            required={true}
                            name="slug"
                            // control={form.control}
                            label="Slug"
                            placeholder="Enter your Slug"
                            value={(wData as IWisdom)?.slug}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="shortDescription"
                            // control={form.control}
                            label="Short Description"
                            required={true}
                            placeholder="Enter your Wisdom List Short Description"
                            value={(wData as IWisdom)?.shortDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="sequence"
                            // control={form.control}
                            label="Sequence"
                            placeholder="Enter your Sequence"
                            type="number"
                            value={(wData as IWisdom)?.sequence || ''}
                            onChange={handleInputChange}
                          />
                          <CustomReactSelect
                            options={tagQuery ? tagsList : []}
                            isMulti
                            label="Tags"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Select Tags For Wisdom List"
                            onInputChange={handleSearchTag}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'tags', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.tags || []}
                          />

                          <CustomReactSelect
                            options={categoryQuery ? categoryList : []}
                            isMulti
                            label="Category"
                            getOptionLabel={(option) => option.name}
                            getOptionValue={(option) => option._id}
                            placeholder="Select Wisdom Category"
                            onInputChange={handleSearchCategory}
                            onChange={(e: any) =>
                              handleInputChange({
                                target: { name: 'categories', value: e }
                              })
                            }
                            value={(wData as IWisdom)?.categories || []}
                          />

                          <CustomTextField
                            name="createdAt"
                            // control={form.control}
                            label="Publish Date"
                            type="date"
                            value={
                              (wData as IWisdom)?.createdAt
                                ? new Date((wData as IWisdom).createdAt)
                                    .toISOString()
                                    .split('T')[0]
                                : ''
                            }
                            onChange={handleInputChange}
                          />
                          <CustomDropdown
                            // control={form.control}
                            label="Prefer Language"
                            name="prefer_language"
                            placeholder="Select Prefered Language"
                            value={(wData as IWisdom)?.prefered_language || ''}
                            defaultValue={
                              (wData as IWisdom)?.prefered_language || ''
                            }
                            data={languageData}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'prefered_language',
                                  value: value.value
                                }
                              })
                            }
                          />

                          <CustomDropdown
                            // control={form.control}
                            label="Content Type"
                            name="content_type"
                            required={true}
                            placeholder="Select Content Type"
                            value={(wData as IWisdom)?.content_type}
                            defaultValue={
                              (wData as IWisdom)?.content_type || ''
                            }
                            data={[
                              { _id: 'general', name: 'General' },
                              { _id: 'quotes', name: 'Quotes' },
                              { _id: 'prayer', name: 'Prayer' },
                              { _id: 'jaago', name: 'Jaago' }
                            ]}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'content_type',
                                  value: value.value
                                }
                              })
                            }
                          />

                          {((wData as IWisdom)?.content_type === 'general' ||
                            (wData as IWisdom)?.content_type === 'prayer') && (
                            <div className="space-y-1">
                              {/* <Label htmlFor="web.description.en">Select Content Type is General/Prayer</Label> */}
                              <div className="my-5 space-y-1">
                                <CustomDropdown
                                  // control={form.control}
                                  label="Prefer Content"
                                  name="prefer_content"
                                  placeholder="Select prefer Content"
                                  value={
                                    (wData as IWisdom)?.prefered_content_type
                                  }
                                  defaultValue={
                                    (wData as IWisdom)?.prefered_content_type ||
                                    ''
                                  }
                                  data={[
                                    { _id: 'article', name: 'Article' },
                                    { _id: 'audio', name: 'Audio' },
                                    { _id: 'video', name: 'Video' }
                                  ]}
                                  onChange={(value) =>
                                    handleInputChange({
                                      target: {
                                        name: 'prefered_content_type',
                                        value: value.value
                                      }
                                    })
                                  }
                                />
                              </div>
                              <div className="my-5 flex items-center justify-around space-x-6">
                                {contentSubType.map((type: string) => (
                                  <div
                                    key={type}
                                    className="flex items-center space-x-2"
                                  >
                                    <FormLabel>{type.toUpperCase()}</FormLabel>
                                    <Checkbox
                                      checked={
                                        (wData as IWisdom)
                                          ?.general_prayer_content_type?.[
                                          type
                                        ] || false
                                      }
                                      onCheckedChange={
                                        (checked: boolean) =>
                                          handleInputChange({
                                            target: {
                                              name: `general_prayer_content_type.${type}`,
                                              type: 'checkbox',
                                              checked: checked
                                            }
                                          }) // Pass correct type
                                      }
                                    />
                                  </div>
                                ))}
                              </div>

                              <div className="space-y-1">
                                <div className="flex  items-center space-x-6 py-4">
                                  <Label htmlFor="web.description.en">
                                    Google Speech
                                  </Label>
                                  <Switch
                                    checked={
                                      (wData as IWisdom)?.google_speech || false
                                    }
                                    onCheckedChange={(checked: any) =>
                                      handleInputChange({
                                        target: {
                                          type: 'checkbox',
                                          name: 'google_speech',
                                          checked
                                        }
                                      })
                                    }
                                  />
                                </div>
                              </div>
                              {(wData as IWisdom)?.general_prayer_content_type
                                ?.audio && (
                                <div className="space-y-1">
                                  <FormItem className="space-y-3">
                                    <FormLabel>Audio Banner Image</FormLabel>
                                    <FileUploader
                                      value={
                                        audioBannerImage
                                          ? [audioBannerImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setAudioBannerImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'general_prayer_content.audio.banner_image',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)
                                        ?.general_prayer_content?.audio
                                        ?.banner_image === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)
                                                  ?.general_prayer_content
                                                  ?.audio?.banner_image
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </FormItem>
                                  <FormItem className="space-y-3">
                                    <FormLabel>Audio Thumbnail Image</FormLabel>
                                    <FileUploader
                                      value={
                                        audioThumbnailImage
                                          ? [audioThumbnailImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setAudioThumbnailImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'general_prayer_content.audio.thumbnail_image',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)
                                        ?.general_prayer_content?.audio
                                        ?.thumbnail_image === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)
                                                  ?.general_prayer_content
                                                  ?.audio?.thumbnail_image
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </FormItem>
                                  <FormItem className="!my-8">
                                    <FormLabel>Audio File</FormLabel>
                                    <CustomAudioFileUploader
                                      value={
                                        audioFile ||
                                        (typeof wData?.general_prayer_content
                                          ?.audio?.audiofile === 'string'
                                          ? wData.general_prayer_content.audio
                                              .audiofile
                                          : null)
                                      }
                                      onValueChange={(newFile) => {
                                        setAudioFile(newFile || null);
                                        handleInputChange({
                                          target: {
                                            name: 'general_prayer_content.audio.audiofile',
                                            type: 'file',
                                            files: newFile ? [newFile] : []
                                          }
                                        });
                                      }}
                                    />
                                  </FormItem>
                                </div>
                              )}
                              {(wData as IWisdom)?.general_prayer_content_type
                                ?.video && (
                                <div className="space-y-1">
                                  <div className="space-y-1">
                                    <FormItem className="space-y-3">
                                      <FormLabel>Video Banner Image</FormLabel>
                                      <FileUploader
                                        value={
                                          videoBannerImage
                                            ? [videoBannerImage]
                                            : []
                                        }
                                        onValueChange={(newFiles: any) => {
                                          setVideoBannerImage(
                                            newFiles[0] || null
                                          );
                                          handleInputChange({
                                            target: {
                                              name: 'general_prayer_content.video.banner_image',
                                              type: 'file',
                                              files: newFiles
                                            }
                                          });
                                        }}
                                        accept={{ 'image/*': [] }}
                                        maxSize={1024 * 1024 * 2}
                                      />{' '}
                                      <>
                                        {typeof (wData as IWisdom)
                                          ?.general_prayer_content?.video
                                          ?.banner_image === 'string' && (
                                          <>
                                            <div className="max-h-48 space-y-4">
                                              <FileViewCard
                                                existingImageURL={
                                                  (wData as IWisdom)
                                                    ?.general_prayer_content
                                                    ?.video?.banner_image
                                                }
                                              />
                                            </div>
                                          </>
                                        )}
                                      </>
                                    </FormItem>
                                    <FormItem className="space-y-3">
                                      <FormLabel>
                                        Video Thumbnail Image
                                      </FormLabel>
                                      <FileUploader
                                        value={
                                          videoThumbnailImage
                                            ? [videoThumbnailImage]
                                            : []
                                        }
                                        onValueChange={(newFiles: any) => {
                                          setVideoThumbnailImage(
                                            newFiles[0] || null
                                          );
                                          handleInputChange({
                                            target: {
                                              name: 'general_prayer_content.video.thumbnail_image',
                                              type: 'file',
                                              files: newFiles
                                            }
                                          });
                                        }}
                                        accept={{ 'image/*': [] }}
                                        maxSize={1024 * 1024 * 2}
                                      />{' '}
                                      <>
                                        {typeof (wData as IWisdom)
                                          ?.general_prayer_content?.video
                                          ?.thumbnail_image === 'string' && (
                                          <>
                                            <div className="max-h-48 space-y-4">
                                              <FileViewCard
                                                existingImageURL={
                                                  (wData as IWisdom)
                                                    ?.general_prayer_content
                                                    ?.article?.thumbnail_image
                                                }
                                              />
                                            </div>
                                          </>
                                        )}
                                      </>
                                    </FormItem>
                                    <div className="my-3 space-y-3">
                                      <CustomTextField
                                        name="general_prayer_content.video.video_link"
                                        // control={form.control}
                                        label="Video Link"
                                        placeholder="Enter the Video Link"
                                        value={
                                          (wData as IWisdom)
                                            ?.general_prayer_content?.video
                                            ?.video_link || ''
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </div>
                                  </div>
                                </div>
                              )}
                              {(wData as IWisdom)?.general_prayer_content_type
                                ?.article && (
                                <div className="space-y-1">
                                  <FormItem className="space-y-3">
                                    <FormLabel>Article Banner Image</FormLabel>
                                    <FileUploader
                                      value={
                                        articleBannerImage
                                          ? [articleBannerImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setArticleBannerImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'general_prayer_content.article.banner_image',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)
                                        ?.general_prayer_content?.article
                                        ?.banner_image === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)
                                                  ?.general_prayer_content
                                                  ?.article?.banner_image
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </FormItem>
                                  <FormItem className="space-y-3">
                                    <FormLabel>
                                      Article Thumbnail Image
                                    </FormLabel>
                                    <FileUploader
                                      value={
                                        articleThumbnailImage
                                          ? [articleThumbnailImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setArticleThumbnailImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'general_prayer_content.article.thumbnail_image',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)
                                        ?.general_prayer_content?.article
                                        ?.thumbnail_image === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)
                                                  ?.general_prayer_content
                                                  ?.article?.thumbnail_image
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </FormItem>
                                </div>
                              )}
                            </div>
                          )}

                          {(wData as IWisdom)?.content_type === 'jaago' && (
                            <div className="space-y-1">
                              <Label htmlFor="web.description.en">
                                Content Type is Jagoo
                              </Label>
                              <div className="space-y-1">
                                <FormItem className="space-y-3">
                                  <FormLabel>Jaago Banner Image</FormLabel>
                                  <FileUploader
                                    value={
                                      jaagoBannerImage ? [jaagoBannerImage] : []
                                    }
                                    onValueChange={(newFiles: any) => {
                                      setJaagoBannerImage(newFiles[0] || null);
                                      handleInputChange({
                                        target: {
                                          name: 'jaago_content.banner_image',
                                          type: 'file',
                                          files: newFiles
                                        }
                                      });
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />{' '}
                                  <>
                                    {typeof (wData as IWisdom)?.jaago_content
                                      ?.banner_image === 'string' && (
                                      <>
                                        <div className="max-h-48 space-y-4">
                                          <FileViewCard
                                            existingImageURL={
                                              (wData as IWisdom)?.jaago_content
                                                ?.banner_image
                                            }
                                          />
                                        </div>
                                      </>
                                    )}
                                  </>
                                </FormItem>
                                <FormItem className="space-y-3">
                                  <FormLabel>Jaago Thumbnail Image</FormLabel>
                                  <FileUploader
                                    value={
                                      jaagoThumbnailImage
                                        ? [jaagoThumbnailImage]
                                        : []
                                    }
                                    onValueChange={(newFiles: any) => {
                                      setJaagoThumbnailImage(
                                        newFiles[0] || null
                                      );
                                      handleInputChange({
                                        target: {
                                          name: 'jaago_content.thumbnail_image',
                                          type: 'file',
                                          files: newFiles
                                        }
                                      });
                                    }}
                                    accept={{ 'image/*': [] }}
                                    maxSize={1024 * 1024 * 2}
                                  />{' '}
                                  <>
                                    {typeof (wData as IWisdom)?.jaago_content
                                      ?.thumbnail_image === 'string' && (
                                      <>
                                        <div className="max-h-48 space-y-4">
                                          <FileViewCard
                                            existingImageURL={
                                              (wData as IWisdom)?.jaago_content
                                                ?.thumbnail_image
                                            }
                                          />
                                        </div>
                                      </>
                                    )}
                                  </>
                                </FormItem>
                                <div className="my-3 space-y-3">
                                  <CustomTextField
                                    name="jaago_content.jaago_link"
                                    // control={form.control}
                                    label="Jaago Link URL"
                                    placeholder="Enter the your Jaago URL Link"
                                    value={
                                      (wData as IWisdom)?.jaago_content
                                        ?.jaago_link || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </div>
                            </div>
                          )}

                          {/* Show this only if content_type is "quotes" */}
                          {(wData as IWisdom)?.content_type === 'quotes' && (
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-muted-foreground">
                                Select Quote Type
                              </label>
                              <RadioGroup
                                className="flex space-x-4"
                                value={(wData as IWisdom)?.quotes_content || ''}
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
                                  <RadioGroupItem value="text" />
                                  <span>Text Quote</span>
                                </label>
                                <label className="flex cursor-pointer items-center space-x-2">
                                  <RadioGroupItem value="image" />
                                  <span>Image Quote</span>
                                </label>
                              </RadioGroup>
                              {/* Conditionally render text input or file uploader */}
                              {/* {quoteType === 'text' && (
                                <Input
                                  type="text"
                                  placeholder="Enter your quote text"
                                  className="w-full"
                                  name="quote_text"
                                />
                              )}
                              {quoteType === 'image' && (
                                <CustomFileUploader
                                  accept="image/*"
                                  label="Upload Quote Image"
                                  name="quote_image"
                                />
                              )} */}
                            </div>
                          )}

                          <CustomTextField
                            name="metaTitle"
                            // control={form.control}
                            label="Meta Title"
                            placeholder="Enter your Meta Title"
                            value={(wData as IWisdom)?.metaTitle}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaDescription"
                            // control={form.control}
                            label="Meta Description"
                            placeholder="Enter your Meta Description"
                            value={(wData as IWisdom)?.metaDescription}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="metaKeywords"
                            // control={form.control}
                            label="Meta keywords"
                            placeholder="Enter your Meta Keywords"
                            value={(wData as IWisdom)?.metaKeywords || ''}
                            onChange={handleInputChange}
                          />

                          <div className="space-y-1">
                            <CustomTextEditor
                              name="customCode_Header"
                              label="Custom Code (Header)"
                              value={
                                (wData as IWisdom)?.customCode_Header || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'customCode_Header',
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
                                    name: 'seo_image',
                                    type: 'file',
                                    files: newFiles
                                  }
                                });
                              }}
                              accept={{ 'image/*': [] }}
                              maxSize={1024 * 1024 * 2}
                            />{' '}
                            <>
                              {typeof (wData as IWisdom)?.seo_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (wData as IWisdom)?.seo_image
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
                              {typeof (wData as IWisdom)?.mob_banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (wData as IWisdom)?.mob_banner_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>

                          <FormItem className="space-y-3">
                            <FormLabel>Desktop Banner Image</FormLabel>
                            <FileUploader
                              value={bannerImage ? [bannerImage] : []}
                              onValueChange={(newFiles: any) => {
                                setBannerImage(newFiles[0] || null);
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
                              {typeof (wData as IWisdom)?.banner_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileViewCard
                                      existingImageURL={
                                        (wData as IWisdom)?.banner_image
                                      }
                                    />
                                  </div>
                                </>
                              )}
                            </>
                          </FormItem>
                          {/* <FormItem className="space-y-3">
                                                            <FormLabel>Logo Image</FormLabel>
                                                            <FileUploader
                                                                value={logoImage ? [logoImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setLogoImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'logo_image', type: 'file', files: newFiles } });
                                                                }}
                                                                // onUpload={handleInputChange}
                                                                accept={{ 'image/*': [] }}
                                                                // maxFiles={2}
                                                                maxSize={1024 * 1024 * 2}
                                                            // multiple
                                                            />
                                                             <>
                                                                {typeof (wData as IWisdom)?.logo_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard
                                                                            existingImageURL={(wData as IWisdom)?.logo_image }
                                                                        />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem> */}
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
                              {typeof (wData as IWisdom)?.thumbnail_image ===
                                'string' && (
                                <>
                                  <div className="max-h-48 space-y-4">
                                    <FileCard
                                      existingImageURL={
                                        (wData as IWisdom)?.thumbnail_image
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
                      <CardTitle>WISDOM LIST WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(wData as IWisdom)?.web?.active}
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
                        {/* if contentType is Prayer/General  */}
                        <>
                          {((wData as IWisdom)?.content_type === 'general' ||
                            (wData as IWisdom)?.content_type === 'prayer') && (
                            <>
                              {' '}
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  CONTENT TYPE{' '}
                                  {(
                                    wData as IWisdom
                                  )?.content_type?.toUpperCase()}{' '}
                                  IS CHECKED
                                </h1>
                                <CardTitle>WEB-ENGLISH</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.general_prayer.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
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
                                    name="web.general_prayer.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
                                        ?.shortDescription?.en
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <CustomTextEditor
                                    name="web.general_prayer.description.en"
                                    label="Description"
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
                                        ?.description?.en || ''
                                    }
                                    required={false}
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'web.general_prayer.description.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {/* if contentType is Quotes */}
                          {(wData as IWisdom)?.content_type === 'quotes' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE QUOTES IS CHECKED</h1>
                                <CardTitle>WEB-ENGLISH</CardTitle>
                              </CardHeader>
                              {(wData as IWisdom)?.quotes_content === 'text' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-1">
                                    <Label htmlFor="name">By</Label>
                                    <Input
                                      name="web.quotes.text.by.en"
                                      placeholder="Enter Name as Quotes By"
                                      value={
                                        (wData as IWisdom)?.web?.quotes?.text
                                          ?.by?.en || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <CustomTextEditor
                                      name="web.quotes.text.quote.en"
                                      label="Description"
                                      value={
                                        (wData as IWisdom)?.web?.quotes?.text
                                          ?.quote?.en || ''
                                      }
                                      required={false}
                                      onChange={(value) =>
                                        handleInputChange({
                                          target: {
                                            name: 'web.quotes.text.quote.en',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                  </div>
                                </CardContent>
                              ) : (wData as IWisdom)?.quotes_content ===
                                'image' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-3">
                                    <Label>Quotes English Image</Label>
                                    <FileUploader
                                      value={
                                        webQuoteEngImage
                                          ? [webQuoteEngImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setWebQuoteEngImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'web.quotes.quote_image.en',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)?.web?.quotes
                                        ?.quote_image?.en === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom).web?.quotes
                                                  ?.quote_image?.en
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </div>
                                </CardContent>
                              ) : null}
                            </>
                          )}

                          {/* if contentType is Jaago */}
                          {(wData as IWisdom)?.content_type === 'jaago' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE JAAGO IS CHECKED</h1>
                                <CardTitle>WEB-ENGLISH</CardTitle>
                              </CardHeader>

                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.jaago.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.web?.jaago?.title
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="web.jaago.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.web?.jaago
                                        ?.shortDescription?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {(wData as IWisdom)?.content_type === undefined && (
                            <>
                              <h1 className="text-bold m-5 p-5 text-center">
                                Select the Content Type First To Fill the
                                Content Details
                              </h1>
                            </>
                          )}
                        </>
                      </TabsContent>

                      {/* Hindi Content */}
                      <TabsContent value="Hindi">
                        {/* if contentType is Prayer/General  */}
                        <>
                          {((wData as IWisdom)?.content_type === 'general' ||
                            (wData as IWisdom)?.content_type === 'prayer') && (
                            <>
                              {' '}
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  CONTENT TYPE{' '}
                                  {(
                                    wData as IWisdom
                                  )?.content_type?.toUpperCase()}{' '}
                                  IS CHECKED
                                </h1>
                                <CardTitle>WEB-HINDI</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.general_prayer.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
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
                                    name="web.general_prayer.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <CustomTextEditor
                                    name="web.general_prayer.description.hi"
                                    label="Description"
                                    value={
                                      (wData as IWisdom)?.web?.general_prayer
                                        ?.description?.hi || ''
                                    }
                                    required={false}
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'web.general_prayer.description.hi',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {/* if contentType is Quotes */}
                          {(wData as IWisdom)?.content_type === 'quotes' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE QUOTES IS CHECKED</h1>
                                <CardTitle>WEB-HINDI</CardTitle>
                              </CardHeader>
                              {(wData as IWisdom)?.quotes_content === 'text' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-1">
                                    <Label htmlFor="name">By</Label>
                                    <Input
                                      name="web.quotes.text.by.hi"
                                      placeholder="Enter Name as Quotes By"
                                      value={
                                        (wData as IWisdom)?.web?.quotes?.text
                                          ?.by?.hi || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <CustomTextEditor
                                      name="web.quotes.text.quote.en"
                                      label="Description"
                                      value={
                                        (wData as IWisdom)?.web?.quotes?.text
                                          ?.quote?.hi || ''
                                      }
                                      required={false}
                                      onChange={(value) =>
                                        handleInputChange({
                                          target: {
                                            name: 'web.quotes.text.quote.hi',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                  </div>
                                </CardContent>
                              ) : (wData as IWisdom)?.quotes_content ===
                                'image' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-3">
                                    <Label>Quotes Hindi Image</Label>
                                    <FileUploader
                                      value={
                                        webQuoteHiImage ? [webQuoteHiImage] : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setWebQuoteHiImage(newFiles[0] || null);
                                        handleInputChange({
                                          target: {
                                            name: 'web.quotes.quote_image.hi',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)?.web?.quotes
                                        ?.quote_image?.hi === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)?.web?.quotes
                                                  ?.quote_image?.hi
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </div>
                                </CardContent>
                              ) : null}
                            </>
                          )}

                          {/* if contentType is Jaago */}
                          {(wData as IWisdom)?.content_type === 'jaago' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE JAAGO IS CHECKED</h1>
                                <CardTitle>WEB-HINDI</CardTitle>
                              </CardHeader>

                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="web.jaago.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.web?.jaago?.title
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="web.jaago.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.web?.jaago
                                        ?.shortDescription?.hi
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {(wData as IWisdom)?.content_type === undefined && (
                            <>
                              <h1 className="text-bold m-5 p-5 text-center">
                                Select the Content Type First To Fill the
                                Content Details
                              </h1>
                            </>
                          )}
                        </>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </TabsContent>

                {/* App Tab Content */}
                <TabsContent value="app">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-center gap-5">
                      <CardTitle className="">WISDOM LIST APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(wData as IWisdom)?.app?.active}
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
                        {/* if contentType is Prayer/General  */}
                        <>
                          {((wData as IWisdom)?.content_type === 'general' ||
                            (wData as IWisdom)?.content_type === 'prayer') && (
                            <>
                              {' '}
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  CONTENT TYPE{' '}
                                  {(
                                    wData as IWisdom
                                  )?.content_type?.toUpperCase()}{' '}
                                  IS CHECKED
                                </h1>
                                <CardTitle>APP-ENGLISH</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.general_prayer.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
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
                                    name="app.general_prayer.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
                                        ?.shortDescription?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <CustomTextEditor
                                    name="app.general_prayer.description.en"
                                    label="Description"
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
                                        ?.description?.en || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'app.general_prayer.description.en',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {/* if contentType is Quotes */}
                          {(wData as IWisdom)?.content_type === 'quotes' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE QUOTES IS CHECKED</h1>
                                <CardTitle>APP-ENGLISH</CardTitle>
                              </CardHeader>
                              {(wData as IWisdom)?.quotes_content === 'text' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-1">
                                    <Label htmlFor="name">By</Label>
                                    <Input
                                      name="app.quotes.text.by.en"
                                      placeholder="Enter Name as Quotes By"
                                      value={
                                        (wData as IWisdom)?.app?.quotes?.text
                                          ?.by?.en || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <CustomTextEditor
                                      name="app.quotes.text.quote.en"
                                      label="Description"
                                      value={
                                        (wData as IWisdom)?.app?.quotes?.text
                                          ?.quote?.en || ''
                                      }
                                      required={false}
                                      onChange={(value) =>
                                        handleInputChange({
                                          target: {
                                            name: 'app.quotes.text.quote.en',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                  </div>
                                </CardContent>
                              ) : (wData as IWisdom)?.quotes_content ===
                                'image' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-3">
                                    <Label>Quotes English Image</Label>
                                    <FileUploader
                                      value={
                                        appQuoteEngImage
                                          ? [appQuoteEngImage]
                                          : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setAppQuoteEngImage(
                                          newFiles[0] || null
                                        );
                                        handleInputChange({
                                          target: {
                                            name: 'app.quotes.quote_image.en',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)?.app?.quotes
                                        ?.quote_image?.en === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)?.app?.quotes
                                                  ?.quote_image?.en
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </div>
                                </CardContent>
                              ) : null}
                            </>
                          )}

                          {/* if contentType is Jaago */}
                          {(wData as IWisdom)?.content_type === 'jaago' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE JAAGO IS CHECKED</h1>
                                <CardTitle>APP-ENGLISH</CardTitle>
                              </CardHeader>

                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.jaago.title.en"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.app?.jaago?.title
                                        ?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="app.jaago.shortDescription.en"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.app?.jaago
                                        ?.shortDescription?.en || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {(wData as IWisdom)?.content_type === undefined && (
                            <>
                              <h1 className="text-bold m-5 p-5 text-center">
                                Select the Content Type First To Fill the
                                Content Details
                              </h1>
                            </>
                          )}
                        </>
                      </TabsContent>

                      {/* Hindi Content */}
                      <TabsContent value="Hindi">
                        {/* if contentType is Prayer/General  */}
                        <>
                          {((wData as IWisdom)?.content_type === 'general' ||
                            (wData as IWisdom)?.content_type === 'prayer') && (
                            <>
                              {' '}
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>
                                  CONTENT TYPE{' '}
                                  {(
                                    wData as IWisdom
                                  )?.content_type?.toUpperCase()}{' '}
                                  IS CHECKED{' '}
                                </h1>
                                <CardTitle>APP-HINDI</CardTitle>
                              </CardHeader>
                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.general_prayer.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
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
                                    name="app.general_prayer.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                                <div className="space-y-1">
                                  <CustomTextEditor
                                    name="app.general_prayer.description.hi"
                                    label="Description"
                                    value={
                                      (wData as IWisdom)?.app?.general_prayer
                                        ?.description?.hi || ''
                                    }
                                    onChange={(value) =>
                                      handleInputChange({
                                        target: {
                                          name: 'app.general_prayer.description.hi',
                                          value: value,
                                          type: 'text'
                                        }
                                      })
                                    }
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {/* if contentType is Quotes */}
                          {(wData as IWisdom)?.content_type === 'quotes' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE QUOTES IS CHECKED</h1>
                                <CardTitle>APP-HINDI</CardTitle>
                              </CardHeader>
                              {(wData as IWisdom)?.quotes_content === 'text' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-1">
                                    <Label htmlFor="name">By</Label>
                                    <Input
                                      name="app.quotes.text.by.hi"
                                      placeholder="Enter Name as Quotes By"
                                      value={
                                        (wData as IWisdom)?.app?.quotes?.text
                                          ?.by?.hi || ''
                                      }
                                      onChange={handleInputChange}
                                    />
                                  </div>
                                  <div className="space-y-1">
                                    <CustomTextEditor
                                      name="app.quotes.text.quote.hi"
                                      label="Description"
                                      value={
                                        (wData as IWisdom)?.app?.quotes?.text
                                          ?.quote?.hi || ''
                                      }
                                      required={false}
                                      onChange={(value) =>
                                        handleInputChange({
                                          target: {
                                            name: 'app.quotes.text.quote.hi',
                                            value: value,
                                            type: 'text'
                                          }
                                        })
                                      }
                                    />
                                  </div>
                                </CardContent>
                              ) : (wData as IWisdom)?.quotes_content ===
                                'image' ? (
                                <CardContent className="space-y-2">
                                  <div className="space-y-3">
                                    <Label>Quotes Hindi Image</Label>
                                    <FileUploader
                                      value={
                                        appQuoteHiImage ? [appQuoteHiImage] : []
                                      }
                                      onValueChange={(newFiles: any) => {
                                        setAppQuoteHiImage(newFiles[0] || null);
                                        handleInputChange({
                                          target: {
                                            name: 'app.quotes.quote_image.hi',
                                            type: 'file',
                                            files: newFiles
                                          }
                                        });
                                      }}
                                      accept={{ 'image/*': [] }}
                                      maxSize={1024 * 1024 * 2}
                                    />{' '}
                                    <>
                                      {typeof (wData as IWisdom)?.app?.quotes
                                        ?.quote_image?.hi === 'string' && (
                                        <>
                                          <div className="max-h-48 space-y-4">
                                            <FileViewCard
                                              existingImageURL={
                                                (wData as IWisdom)?.app?.quotes
                                                  ?.quote_image?.hi
                                              }
                                            />
                                          </div>
                                        </>
                                      )}
                                    </>
                                  </div>
                                </CardContent>
                              ) : null}
                            </>
                          )}

                          {/* if contentType is Jaago */}
                          {(wData as IWisdom)?.content_type === 'jaago' && (
                            <>
                              <CardHeader className="flex flex-row items-center justify-between">
                                <h1>CONTENT TYPE JAAGO IS CHECKED</h1>
                                <CardTitle>APP-HINDI</CardTitle>
                              </CardHeader>

                              <CardContent className="space-y-2">
                                <div className="space-y-1">
                                  <Label htmlFor="name">Title</Label>
                                  <Input
                                    name="app.jaago.title.hi"
                                    placeholder="Enter your Title"
                                    value={
                                      (wData as IWisdom)?.app?.jaago?.title
                                        ?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>

                                <div className="space-y-1">
                                  <Label htmlFor="name">
                                    Short Description
                                  </Label>
                                  <Input
                                    name="app.jaago.shortDescription.hi"
                                    placeholder="Enter your Short Description"
                                    // aria-controls={form.control}
                                    value={
                                      (wData as IWisdom)?.app?.jaago
                                        ?.shortDescription?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </div>
                              </CardContent>
                            </>
                          )}

                          {(wData as IWisdom)?.content_type === undefined && (
                            <>
                              <h1 className="text-bold m-5 p-5 text-center">
                                Select the Content Type First To Fill the
                                Content Details
                              </h1>
                            </>
                          )}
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
            onClick={() => handleSubmit()}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submit...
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
