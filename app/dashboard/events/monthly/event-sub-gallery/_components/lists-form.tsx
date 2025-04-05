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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';

import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Loader2 } from 'lucide-react';
import {
  addEditEventSubGalleryList,
  fetchSingleEventSubGalleryList,
  IEventSubGallery,
  updateEventSubGalleryListData
} from '@/redux/slices/events/utils/eventSubGallerySlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const subEventId = params.get('subEventId');

  console.log('The entity Id value is:', entityId, subEventId);
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleEventSubGalleryState: { addEditLoading, data: eData }
  } = useAppSelector((state) => state.eventSubGallery);

  console.log('The eData value is:', eData);

  const [galleryImage, setGalleryImage] = React.useState<File | null>(null);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleEventSubGalleryList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (subEventId) {
      dispatch(updateEventSubGalleryListData({ ['subEventId']: subEventId }));
    }
  }, [subEventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEventSubGalleryListData({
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
    const requiredFields: (keyof IEventSubGallery)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(eData as IEventSubGallery)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventSubGallery]?: string } = {
        name: 'Name'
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
      dispatch(addEditEventSubGalleryList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/event-sub-gallery?subEventId=${subEventId}`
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

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly Event Sub Gallery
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
                placeholder="Enter the Monthly Event Shedule Name"
                value={(eData as IEventSubGallery)?.name || ''}
                onChange={handleInputChange}
              />
              <CustomTextField
                name="sequence"
                label="Sequence"
                placeholder="Enter your Sequence"
                type="number"
                value={(eData as IEventSubGallery)?.sequence || ''}
                onChange={handleInputChange}
              />

              <FormItem className="space-y-3">
                <FormLabel> Image</FormLabel>
                <FileUploader
                  value={galleryImage ? [galleryImage] : []}
                  onValueChange={(newFiles: any) => {
                    setGalleryImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'galleryImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (eData as IEventSubGallery)?.galleryImage ===
                  'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (eData as IEventSubGallery)?.galleryImage
                      }
                    />
                  </div>
                )}
              </FormItem>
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
