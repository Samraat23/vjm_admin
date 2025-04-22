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
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import {
  addEditEventGalleryList,
  fetchGalleryEventList,
  fetchSingleGalleryEventList,
  IEventGallery,
  updateGalleryEventListData
} from '@/redux/slices/events/annually/utils/gallerySlice';

import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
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
import CustomRadioSelector from '@/utils/CustomRadioSelector';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const [galleryImage, setGalleryImage] = useState<File | null>(null);

  const {
    singleGalleryEventState: {
      loading: singleGalleryEventLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.annuallyGallaryEvents);

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchGalleryEventList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );

  // useEffect for Fetching the Dropdown data
  useEffect(() => {
    if (eventId) {
      dispatch(updateGalleryEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleGalleryEventList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateGalleryEventListData({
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

  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    dispatch(updateGalleryEventListData({ [name]: value }));
  };

  const handleSubmit = () => {
    const requiredFields: (keyof IEventGallery)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventGallery)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventGallery]?: string } = {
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
      dispatch(addEditEventGalleryList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            // router.push(`/dashboard/events/monthly/gallery?eventId=${eventId}`);
            router.push(
              `/dashboard/events/annually/gallery?eventId=${eventId}`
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
            Annually Event Gallery List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Card className="mx-auto mb-16 w-full">
                  <CardHeader>
                    <CardTitle className="text-left text-lg font-bold">
                      GENERAL
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      <CustomTextField
                        name="name"
                        label="Name"
                        required={true}
                        placeholder="Enter your monthly event name"
                        value={(wData as IEventGallery)?.name || ''}
                        onChange={handleInputChange}
                      />

                      <CustomTextField
                        name="sequence"
                        label="Sequence"
                        placeholder="Enter your Sequence"
                        type="number"
                        value={(wData as IEventGallery)?.sequence || ''}
                        onChange={handleInputChange}
                      />
                      <CustomRadioSelector
                        name="type"
                        control={form.control}
                        label="Image/Video"
                        options={[
                          { value: 'image', label: 'Image' },
                          { value: 'video', label: 'Video' }
                        ]}
                        onChange={handleDropdownChange}
                        value={(wData as IEventGallery)?.type || ''}
                      />
                      {(wData as IEventGallery)?.type === 'image' && (
                        <FormItem className="space-y-3">
                          <FormLabel>Gallery Image</FormLabel>
                          <FileUploader
                            value={galleryImage ? [galleryImage] : []}
                            onValueChange={(newFiles: any) => {
                              setGalleryImage(newFiles[0] || null);
                              handleInputChange({
                                target: {
                                  name: 'value',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />
                          {typeof (wData as IEventGallery)?.value ===
                            'string' && (
                            <div className="max-h-48 space-y-4">
                              <FileViewCard
                                existingImageURL={
                                  (wData as IEventGallery)?.value || ''
                                }
                              />
                            </div>
                          )}
                        </FormItem>
                      )}
                      {(wData as IEventGallery)?.type === 'video' && (
                        <CustomTextField
                          name="value"
                          label="Video Link"
                          placeholder="Enter your Video Link"
                          value={(wData as IEventGallery)?.value || ''}
                          onChange={handleInputChange}
                        />
                      )}
                    </div>
                  </CardContent>
                </Card>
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
