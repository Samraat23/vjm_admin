'use client';
import { FileUploader } from '@/components/file-uploader';
import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addEditWallpaper,
  fetchSingleWallpaper,
  IWallpaper,
  updateWallpaperData
} from '@/redux/slices/wallpaperSlice';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { toast } from 'sonner';
import { Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue
} from '@/components/ui/select';
import CustomRadioSelector from '@/utils/CustomRadioSelector';

type FileField = {
  id: number;
  file: File | null; // Actual File object
  fileType: string;
};

export default function WallpaperForm() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const params = useSearchParams();
  const entityId = params.get('id');
  const [thumbnailImage, setThumbnailImage] = React.useState<File[]>([]); // For single thumbnail image
  const [files, setFiles] = React.useState<File[]>([]); // For multiple files
  const fileTypes = ['PDF', 'JPG', 'WEBP'];

  // File field management
  const [fileFields, setFileFields] = useState<FileField[]>([
    { id: Date.now(), file: null, fileType: fileTypes[0] }
  ]);

  const {
    singleWallpaperState: { loading: dLoading, data: dData }
  } = useAppSelector((state) => state.wallpaper);

  const form = useForm<IWallpaper>({
    defaultValues: {
      payment_type: '',
      category: ''
    }
  });

  React.useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleWallpaper(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (dData && entityId) {
      // Update the form with the fetched wallpaper data
      form.reset({
        payment_type: dData.payment_type || '',
        category: dData.category || '',
        // thumbnail_image: dData.thumbnail_image || null,
        files: dData.files || []
      });
      // Set thumbnail image and files separately
      // setThumbnailImage(dData.thumbnail_image ? [dData.thumbnail_image] : []);
      // setFileFields(dData.files || []);
    }
  }, [dData, entityId, form]);

  console.log('The dData value is:', dData);

  // Handle form field changes
  const handleDropdownChange = (e: any) => {
    const { name, value } = e;
    dispatch(updateWallpaperData({ [name]: value }));
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateWallpaperData({
        [name]:
          type === 'file'
            ? files?.[0]
            : type === 'checkbox'
            ? checked
            : type === 'number'
            ? Number(value)
            : value
      })
    );
  };

  console.log('The files value is', files);

  function onSubmit(data: IWallpaper) {
    dispatch(addEditWallpaper(entityId || null))
      .then((response) => {
        if (response.payload.success) {
          router.push('/dashboard/wallpaper');
          toast.success('Successfully Saved');
          form.reset();
        }
      })
      .catch((err: any) => toast.error('Error :', err));
  }

  useEffect(() => {
    if (thumbnailImage.length > 0) {
      dispatch(updateWallpaperData({ thumbnail_image: thumbnailImage }));
    }
  }, [thumbnailImage]);

  useEffect(() => {
    if (fileFields.length > 0) {
      dispatch(updateWallpaperData({ files: fileFields }));
    }
  }, [fileFields]);

  const handleAddField = () => {
    setFileFields((prev) => [
      ...prev,
      { id: Date.now(), file: null, fileType: fileTypes[0] }
    ]);
  };

  const getFileAcceptType = (fileType: string): string => {
    switch (fileType.toUpperCase()) {
      case 'PDF':
        return '.pdf';
      case 'JPG':
        return '.jpg,.jpeg';
      case 'WEBP':
        return '.webp';
      default:
        return '*';
    }
  };

  console.log('The Multiple files value is:', fileFields);

  const handleRemoveField = (id: number) => {
    setFileFields((prev) => prev.filter((field) => field.id !== id));
  };

  const handleFileChange = (id: number, file: File | null) => {
    console.log(`this $id ${id} or ${file}`);
    setFileFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, file } : field))
    );
  };

  const handleFileTypeChange = (id: number, fileType: string) => {
    setFileFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, fileType } : field))
    );
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Wallpaper Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <CustomRadioSelector
                  name="payment_type"
                  control={form.control}
                  label="Paid/Free"
                  options={[
                    { value: 'free', label: 'Free' },
                    { value: 'paid', label: 'Paid' }
                  ]}
                  onChange={handleDropdownChange}
                />
              </div>
              <FormItem className="space-y-3">
                <FormLabel>Thumbnail Image</FormLabel>
                <FileUploader
                  onValueChange={setThumbnailImage}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2} // 2MB
                  // defaultValue={dData?.thumbnail_image || null}
                />
              </FormItem>

              <div className="space-y-4 rounded-lg border p-4">
                <h3 className="text-lg font-medium">File Uploader</h3>
                {fileFields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex items-center gap-4 rounded-md border p-3"
                  >
                    {/* File Type Dropdown */}
                    <Select
                      value={field.fileType}
                      onValueChange={(value) =>
                        handleFileTypeChange(field.id, value)
                      } // Update selected file type
                    >
                      <SelectTrigger className="w-[150px]">
                        <SelectValue placeholder="Select file type" />
                      </SelectTrigger>
                      <SelectContent>
                        {fileTypes.map((type) => (
                          <SelectItem value={type} key={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* File Input */}
                    <Input
                      type="file"
                      accept={getFileAcceptType(field.fileType)} // Dynamically set the accept attribute
                      onChange={(e) =>
                        handleFileChange(field.id, e.target.files?.[0] || null)
                      }
                      className="flex-1"
                    />

                    {/* Add/Remove Buttons */}
                    {fileFields.length > 1 && (
                      <Button
                        variant="destructive"
                        size="icon"
                        onClick={() => handleRemoveField(field.id)}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                    )}

                    {index === fileFields.length - 1 && (
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={handleAddField}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
              </div>
              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
