'use client';
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';

import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { useDispatch } from 'react-redux';
import { Input } from '@/components/ui/input';

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';
export default function Design8({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();
  const [design8BackgroundImage, setDesign8BackgroundImage] =
    useState<File | null>(null);

  interface contentItem {
    type: string;
    value: File | string;
  }

  const [contentItems, setContentItems] = React.useState<contentItem[]>([
    { type: 'video', value: '' }
  ]);

  const hasInitialized = React.useRef(false);

  useEffect(() => {
    if (!cData?.design8) return;
    if (hasInitialized.current) return;

    const contentItems =
      cData?.design8?.multipleImageVideoSection?.contentItems;

    if (!Array.isArray(contentItems) || contentItems?.length === 0) {
      const defaultItem: contentItem = {
        type: 'video' as string,
        value: ''
      };
      setContentItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design8.multipleImageVideoSection.contentItems': [defaultItem]
        })
      );
    } else {
      const normalizedItems = contentItems?.map((item: contentItem) => ({
        type: item?.type ?? 'video',
        value: item?.value ?? ''
      }));
      setContentItems(normalizedItems);
    }
    hasInitialized.current = true;
  }, [(cData as IMeditationSection)?.design8]);

  const handleContentTypeChange = (index: number, type: string) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = { type, value: '' };
    setContentItems(updatedItems);
  };

  const handleContentValueChange = (index: number, value: string | File) => {
    const updatedItems = [...contentItems];
    updatedItems[index] = {
      ...updatedItems[index],
      value
    };
    setContentItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design8.multipleImageVideoSection.contentItems': updatedItems
      })
    );
  };
  const handleAddContent = () => {
    const updatedItems = [...contentItems, { type: 'video', value: '' }];
    setContentItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design8.multipleImageVideoSection.contentItems': updatedItems
      })
    );
  };

  const handleRemoveContent = (index: number) => {
    const updatedItems = contentItems.filter((_, i) => i !== index);
    setContentItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design8.multipleImageVideoSection.contentItems': updatedItems
      })
    );
  };

  console.log('The cData design8 value is:', cData);
  console.log('The contentItems value is:', contentItems);

  return (
    <>
      {/* Basic Details  */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BASIC DETIAL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomTextField
              name="name"
              label="Design Name"
              type="text"
              value={(cData as IMeditationSection)?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={(cData as IMeditationSection)?.sequence || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              value={(cData as IMeditationSection)?.scrollCSSId}
              type="text"
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Background Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Section Type  */}
            <CustomDropdown
              label="Section Type"
              name="design8.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design8?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design8?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design8.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design8BackgroundImage ? [design8BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign8BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design8.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              {typeof (cData as IMeditationSection)?.design8?.backgroundSection
                ?.backgroundImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IMeditationSection)?.design8?.backgroundSection
                        ?.backgroundImage
                    }
                  />
                </div>
              )}
            </FormItem>
          </form>
        </CardContent>
      </Card>

      {/* Detail Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <CustomDropdown
            // control={form.control}
            label="Detail Alignment"
            name="design8.detailSection.detailAlignment"
            required={true}
            placeholder="Select Content Type"
            value={
              (cData as IMeditationSection)?.design8?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IMeditationSection)?.design8?.detailSection
                ?.detailAlignment || 'left'
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design8.detailSection.detailAlignment',
                  value: value.value
                }
              })
            }
          />

          <form className="space-y-8">
            <Tabs defaultValue="english" className="mt-4 w-full">
              <TabsList className="flex w-full space-x-2 p-0">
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
                <div className="space-y-3">
                  <CustomTextEditor
                    name="design8.detailSection.title.en"
                    label="Title English"
                    value={
                      (cData as IMeditationSection)?.design8?.detailSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design8.detailSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design8.detailSection.description.en"
                    // control={form.control}
                    label="Description English"
                    placeholder="Enter description english"
                    value={
                      (cData as IMeditationSection)?.design8?.detailSection
                        ?.description?.en
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design8.detailSection.description.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>

              <TabsContent value="hindi">
                <div className="space-y-3">
                  <CustomTextEditor
                    name="design8.detailSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IMeditationSection)?.design8?.detailSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design8.detailSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design8.detailSection.description.hi"
                    label="Description Hindi"
                    placeholder="Enter description hindi"
                    value={
                      (cData as IMeditationSection)?.design8?.detailSection
                        ?.description?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design8.detailSection.description.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>
            </Tabs>
          </form>
        </CardContent>
      </Card>

      {/*   the Event and Muliple Video Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle> MULTIPLE VIDEO AND IMAGE SECTION</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IMeditationSection)?.design8?.multipleImageVideoSection
                ?.active
            }
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design8.multipleImageVideoSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <div className="space-y-3">
              <label className="font-medium">Content Items</label>
              {contentItems?.map((item: any, index: number) => (
                <div key={index} className="flex items-center gap-2">
                  {/* Select Type: Video or Image */}
                  <Select
                    value={item.type}
                    onValueChange={(value) =>
                      handleContentTypeChange(index, value)
                    }
                  >
                    <SelectTrigger className="w-32">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="video">Video</SelectItem>
                      <SelectItem value="image">Image</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* Conditional Rendering based on Content Type */}
                  {item.type === 'video' ? (
                    <Input
                      type="text"
                      placeholder="Enter video link"
                      value={typeof item.value === 'string' ? item.value : ''}
                      onChange={(e) =>
                        handleContentValueChange(index, e.target.value)
                      }
                    />
                  ) : (
                    <div className="flex w-full items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) =>
                          handleContentValueChange(
                            index,
                            e.target.files?.[0] || ''
                          )
                        }
                      />
                      {item.value && (
                        <img
                          src={
                            typeof item.value === 'string'
                              ? item.value // Use existing image URL
                              : URL.createObjectURL(item.value) // Use new image file
                          }
                          alt="Uploaded"
                          className="h-10 w-16 object-cover"
                        />
                      )}
                    </div>
                  )}

                  {/* Add & Remove Buttons */}
                  <Button
                    type="button"
                    onClick={handleAddContent}
                    className="px-3 text-white hover:bg-green-500"
                  >
                    +
                  </Button>
                  {contentItems.length > 1 && (
                    <Button
                      type="button"
                      onClick={() => handleRemoveContent(index)}
                      className="bg-gray-400 px-3 text-white hover:bg-red-500"
                    >
                      -
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
