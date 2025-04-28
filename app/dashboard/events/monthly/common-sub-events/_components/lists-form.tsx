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
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomAudioFileUploader from '@/utils/CustomAudioFileUploader';
import { Loader2 } from 'lucide-react';
import {
  addEditCommonSubEventList,
  fetchCommonSubEventList,
  fetchSingleCommonSubEventList,
  ICommonSubEvent,
  updateCommonSubEventListData
} from '@/redux/slices/events/utils/commonSubEventSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleCommonSubEventState: {
      loading: commonSubEventLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.commonSubEvent);

  // const {
  //   tagListState: {
  //     loading: tagListLoading,
  //     data: tagsList = []
  //     // pagination: { totalCount }
  //   }
  // } = useAppSelector((state) => state.tags);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  // const contentSubType = ['audio', 'video'];

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchCommonSubEventList({ field: 'name', keyword: query }));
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
    dispatch(fetchCommonSubEventList());
  }, []);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleCommonSubEventList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateCommonSubEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateCommonSubEventListData({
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
    const requiredFields: (keyof ICommonSubEvent)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ICommonSubEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ICommonSubEvent]?: string } = {
        name: 'name'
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
      dispatch(addEditCommonSubEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/common-sub-events?eventId=${eventId}`
            );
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
            Monthly General & Common Sub Events List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <CustomTextField
                name="name"
                label="Name"
                required={true}
                placeholder="Enter your Common Sub Event Name"
                value={(wData as ICommonSubEvent)?.name}
                onChange={handleInputChange}
              />
              <FormItem className="space-y-3">
                <FormLabel>Thumbanil Image</FormLabel>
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
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (wData as ICommonSubEvent)?.thumbnailImage ===
                    'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (wData as ICommonSubEvent)?.thumbnailImage || ''
                        }
                      />
                    </div>
                  )}
                </>
              </FormItem>
              <div className="space-y-1">
                <Label htmlFor="name">Link</Label>
                <Input
                  name="link"
                  placeholder="Enter Your Link"
                  value={(wData as ICommonSubEvent)?.link}
                  onChange={handleInputChange}
                />
              </div>
              <Tabs defaultValue="english" className="mt-4 w-full">
                <TabsList className="flex w-full space-x-1 p-0">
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

                <TabsContent value="english">
                  <Card className="mx-auto mb-16 w-full">
                    <CardHeader>
                      <CardTitle className="text-left text-lg font-bold">
                        Common & Sub Events Details English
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
                            name="content.title.en"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter your monthly event title"
                            value={
                              (wData as ICommonSubEvent)?.content?.title?.en
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="content.shortDescription.en"
                            // control={form.control}
                            label="Short Description"
                            placeholder="Enter Short Description"
                            type="text"
                            value={
                              (wData as ICommonSubEvent)?.content
                                ?.shortDescription?.en
                            }
                            onChange={handleInputChange}
                          />
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </TabsContent>
                {/* Web Tab Content */}
                <TabsContent value="hindi">
                  <Card className="mx-auto mb-16 w-full">
                    <CardHeader>
                      <CardTitle className="text-left text-lg font-bold">
                        Common & Sub Events Details Hindi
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
                            name="content.title.hi"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter your monthly event title"
                            value={
                              (wData as ICommonSubEvent)?.content?.title?.hi
                            }
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="content.shortDescription.hi"
                            // control={form.control}
                            label="Short Description"
                            placeholder="Enter Your Short Description"
                            type="text"
                            value={
                              (wData as ICommonSubEvent)?.content
                                ?.shortDescription?.hi
                            }
                            onChange={handleInputChange}
                          />
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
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
