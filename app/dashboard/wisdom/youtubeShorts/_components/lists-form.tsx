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
  addEditYoutubeShorts,
  fetchSingleYoutubeShorts,
  fetchYoutubeShortsList,
  IYoutubeShorts,
  updateYoutubeShortsData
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
import { Loader, Loader2 } from 'lucide-react';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleYoutubeShortsState: { addEditLoading, data: cData = [] }
  } = useAppSelector((state) => state.wisdom);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleYoutubeShorts(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;

    dispatch(
      updateYoutubeShortsData({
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
    const requiredFields: (keyof IYoutubeShorts)[] = ['title'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IYoutubeShorts)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IYoutubeShorts]?: string } = {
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
      dispatch(addEditYoutubeShorts(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/wisdom/youtubeShorts');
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
            YoutubeShorts Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form className="" onSubmit={form.handleSubmit(handleSubmit)}>
              <div className="flex items-center space-x-2">
                <Card className="mx-auto mb-16 w-full">
                  <CardHeader>
                    <CardTitle className="text-left text-lg font-bold">
                      Youtube Short's DETAILS
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      <div className="space-y-1">
                        <Label htmlFor="name">Title-English</Label>
                        <Input
                          name="title.en"
                          placeholder="Enter your Title"
                          value={(cData as IYoutubeShorts)?.title?.en}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="name">Title-Hindi</Label>
                        <Input
                          name="title.hi"
                          placeholder="Enter your Title"
                          value={(cData as IYoutubeShorts)?.title?.hi}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="name">Sequence</Label>
                        <Input
                          name="sequence"
                          placeholder="Enter your Sequence"
                          value={(cData as IYoutubeShorts)?.sequence}
                          type="number"
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor="name">YouTube Short's</Label>
                        <Input
                          name="youtube_link"
                          placeholder="Enter your YouTube Link"
                          value={(cData as IYoutubeShorts)?.youtube_link}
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
                          accept={{ 'image/*': [] }}
                          maxSize={1024 * 1024 * 2}
                        />{' '}
                        <>
                          {typeof (cData as IYoutubeShorts)?.thumbnail_image ===
                            'string' && (
                            <>
                              <div className="max-h-48 space-y-4">
                                <FileViewCard
                                  existingImageURL={
                                    (cData as IYoutubeShorts)?.thumbnail_image
                                  }
                                />
                              </div>
                            </>
                          )}
                        </>
                      </FormItem>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Button type="submit">
                {addEditLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submit...
                  </>
                ) : (
                  'Submit'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
