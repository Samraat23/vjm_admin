'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Trash2, X } from 'lucide-react';

export default function Design14({
  cData,
  handleInputChange,
  items,
  setItems
}: {
  cData: any;
  handleInputChange: any;
  items: any;
  setItems: any;
}) {
  const [design14BackgroundImage, setDesign14BackgroundImage] =
    useState<File | null>(null);

  const addItem = () => {
    setItems([
      ...items,
      {
        logoImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      }
    ]);
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };
  items.title = { en: '...', hi: '...' };
  items.description = { en: '...', hi: '...' };
  return (
    <>
      {/* Basic Detai Section */}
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
              value={(cData as IAnnuallySection)?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={(cData as IAnnuallySection)?.sequence || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              value={(cData as IAnnuallySection)?.scrollCSSId}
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
            <CustomTextField
              name="design14.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design14?.backgroundSection
                  ?.color || ''
              }
              onChange={handleInputChange}
            />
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
            label="Title Alignment"
            name="design14.detailSection.titleAlignment"
            required={true}
            placeholder="Select Title Alignment"
            value={
              (cData as IAnnuallySection)?.design14?.detailSection
                ?.titleAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design14?.detailSection
                ?.titleAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design14.detailSection.titleAlignment',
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
                    name="design14.detailSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design14?.detailSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design14.detailSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design14.detailSection.shortDescription.en"
                    label="Short Description English"
                    placeholder="Enter short description english"
                    value={
                      (cData as IAnnuallySection)?.design14?.detailSection
                        ?.shortDescription?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design14.detailSection.shortDescription.en',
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
                    name="design14.detailSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design14?.detailSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design14.detailSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design14.detailSection.shortDescription.hi"
                    label="Short Description Hindi"
                    placeholder="Enter short description hindi"
                    value={
                      (cData as IAnnuallySection)?.design14?.detailSection
                        ?.shortDescription?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design14.detailSection.shortDescription.hi',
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

      {/* Card Details List Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>CARD SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* // Map through items for each logo entry */}
            {items?.map((item: any, index: any) => (
              <div
                key={index}
                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
              >
                {/* Remove Button - Now completely outside the tabs structure */}
                {items.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeItem(index)}
                    className="absolute right-2 top-2 z-10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}

                {/* Everything below is re-structured to ensure tabs don't affect the delete button */}
                <div className="mt-8">
                  <Tabs defaultValue="english" className="w-full">
                    {/* Tabs Header */}
                    <TabsList className="mb-4 flex w-full space-x-2 p-0">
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

                    {/* English Inputs */}
                    <TabsContent value="english">
                      <div className="pb-4">
                        <CustomTextField
                          name={`items[${index}].title.en`}
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={item.title?.en || ''}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="pb-4">
                        <CustomTextField
                          name={`items[${index}].description.en`}
                          label="Card Description (English)"
                          placeholder="Enter Description in English"
                          value={item.description?.en || ''}
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextField
                          name={`items[${index}].title.hi`}
                          label="Card Title (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.title?.hi || ''}
                          onChange={(e) =>
                            handleInputChange(index, 'title.hi', e.target.value)
                          }
                        />
                      </div>
                      <div className="pb-4">
                        <CustomTextField
                          name={`items[${index}].description.hi`}
                          label="Card Description (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.description?.hi || ''}
                          onChange={(e) =>
                            handleInputChange(index, 'title.hi', e.target.value)
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* File Upload for Logo Image */}
                <FormItem className="mt-4 space-y-3">
                  <FormLabel>Card Image</FormLabel>
                  <FileUploader
                    value={item.logoImage ? [item.logoImage] : []}
                    onValueChange={(newFiles) => {
                      console.log('newFiles:', newFiles);
                      try {
                        const updatedItems = [...items];
                        updatedItems[index] = {
                          ...updatedItems[index],
                          logoImage: newFiles[0] || null
                        };
                        setItems(updatedItems);
                      } catch (err) {
                        console.error('Error updating logoImage:', err);
                      }
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                  {typeof item.logoImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.logoImage} />
                    </div>
                  )}
                </FormItem>
              </div>
            ))}

            {/* Add Button */}
            <div className="flex justify-center">
              <Button
                type="button"
                onClick={() => addItem()}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Card Image
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
