'use client';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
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
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useSearchParams } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomDropdown from '@/utils/CustomDropdown';
import { Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  addEditWhyJoin,
  fetchSpecialWhyJoin,
  ISpecialJoin,
  updateSpecialWhyJoinData
} from '@/redux/slices/events/special/utils/whyJoinSlice';
import CustomRadioSelector from '@/utils/CustomRadioSelector';
import { Label } from '@/components/ui/label';

const Page = () => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const eventId = searchParams.get('eventId');

  const {
    specialWhyJoinState: { loading, addEditLoading, data: sData = [] }
  } = useAppSelector((state) => state.specialWhyJoin);

  const [galleryImage, setGalleryImage] = useState<File | null>(null);

  useEffect(() => {
    if (eventId) {
      dispatch(fetchSpecialWhyJoin(eventId));
    }
  }, [eventId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateSpecialWhyJoinData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const form = useForm({});

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSpecialWhyJoinData({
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
    dispatch(updateSpecialWhyJoinData({ [name]: value }));
  };

  const handleSubmit = () => {
    try {
      dispatch(addEditWhyJoin(eventId)).then((response: any) => {
        if (!response?.error) {
          setGalleryImage(null);
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  console.log('sData is ', sData);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Special Event Join Details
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
                placeholder="Enter the Special Event  Name"
                value={(sData as ISpecialJoin)?.name || ''}
                onChange={handleInputChange}
              />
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
                  <>
                    <CustomTextEditor
                      name="description.en"
                      label="Enter Your Description"
                      value={(sData as ISpecialJoin)?.description?.en || ''}
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'description.en',
                            value: value,
                            type: 'text'
                          }
                        })
                      }
                    />
                  </>
                </TabsContent>

                <TabsContent value="Hindi">
                  <>
                    <CustomTextEditor
                      name="description.hi"
                      label="Enter Your Description"
                      value={(sData as ISpecialJoin)?.description?.hi || ''}
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'description.hi',
                            value: value,
                            type: 'text'
                          }
                        })
                      }
                    />
                  </>
                </TabsContent>
              </Tabs>

              <CustomRadioSelector
                name="type"
                control={form.control}
                label="Image/Video"
                options={[
                  { value: 'image', label: 'Image' },
                  { value: 'video', label: 'Video' }
                ]}
                onChange={handleDropdownChange}
                value={(sData as ISpecialJoin)?.type || ''}
              />
              {(sData as ISpecialJoin)?.type === 'image' && (
                <FormItem className="space-y-3">
                  <FormLabel>Image</FormLabel>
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
                    // onUpload={handleInputChange}
                    accept={{ 'image/*': [] }}
                    // maxFiles={2}
                    maxSize={1024 * 1024 * 2}
                    // multiple
                  />
                  <>
                    {typeof (sData as ISpecialJoin)?.value === 'string' && (
                      <>
                        <div className="max-h-48 space-y-4">
                          <FileViewCard
                            existingImageURL={(sData as ISpecialJoin)?.value}
                          />
                        </div>
                      </>
                    )}
                  </>
                </FormItem>
              )}

              {(sData as ISpecialJoin)?.type === 'video' && (
                <CustomTextField
                  name="value"
                  label="Video Link"
                  placeholder="Enter the Special Event Video Link"
                  value={(sData as ISpecialJoin)?.value || ''}
                  onChange={handleInputChange}
                />
              )}

              <div className="flex flex-row items-center gap-3">
                <Label>Button Status</Label>
                <Switch
                  className="!m-0"
                  checked={(sData as ISpecialJoin)?.buttionStatus}
                  // onCheckedChange={handleToggle}
                  onCheckedChange={(checked: any) =>
                    handleInputChange({
                      target: {
                        type: 'checkbox',
                        name: 'buttionStatus',
                        checked
                      }
                    })
                  }
                  aria-label="Toggle Active Status"
                />
              </div>
              {(sData as ISpecialJoin)?.buttionStatus && (
                <>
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
                      <>
                        <CustomTextField
                          name="buttionTitle.en"
                          label="Buttion Title"
                          placeholder="Enter Your Buttion Title"
                          value={
                            (sData as ISpecialJoin)?.buttionTitle?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </>
                    </TabsContent>

                    <TabsContent value="Hindi">
                      <>
                        <CustomTextField
                          name="buttionTitle.hi"
                          label="Buttion Title"
                          placeholder="Enter Your Buttion Title"
                          value={
                            (sData as ISpecialJoin)?.buttionTitle?.hi || ''
                          }
                          onChange={handleInputChange}
                        />
                      </>
                    </TabsContent>
                  </Tabs>

                  <div className="flex items-center gap-2">
                    <Label htmlFor="textColour">Button Color</Label>
                    <Input
                      type="color"
                      name="buttonColor"
                      value={(sData as ISpecialJoin)?.buttonColor || '#000000'}
                      onChange={handleInputChange}
                      className="h-10 w-12 cursor-pointer p-1"
                    />

                    {/* Hex Code Input */}
                    <Input
                      type="text"
                      name="buttonColor"
                      value={(sData as ISpecialJoin)?.buttonColor || '#000000'}
                      // onChange={handleInputChange}
                      placeholder="Enter color hex code"
                      className="flex-1"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Label htmlFor="textColour">Text Color </Label>
                    <Input
                      type="color"
                      name="buttonText"
                      value={(sData as ISpecialJoin)?.buttonText || '#ffffff'}
                      onChange={handleInputChange}
                      className="h-10 w-12 cursor-pointer p-1"
                    />
                    <Input
                      type="text"
                      name="buttonText"
                      value={(sData as ISpecialJoin)?.buttonText || '#ffffff'}
                      // onChange={handleInputChange}
                      placeholder="Enter color hex code"
                      className="flex-1"
                    />
                  </div>
                </>
              )}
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
};

export default Page;
