'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';

import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Trash2, X } from 'lucide-react';
import { useAppDispatch } from '@/redux/hooks';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design14({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useAppDispatch();

  type ItemType = {
    cardImage: File | string | null;
    title: { en: string; hi: string };
    description: { en: string; hi: string };
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      cardImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  React.useEffect(() => {
    if (!cData?.design14) return;
    if (hasInitialized.current) return;

    const cardSection = cData?.design14?.cardSection;

    if (!Array.isArray(cardSection) || cardSection?.length === 0) {
      const defaultItem: ItemType = {
        cardImage: null,
        title: {
          en: '',
          hi: ''
        },
        description: {
          en: '',
          hi: ''
        }
      };
      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({ 'design14.cardSection': [defaultItem] })
      );
    } else {
      const normalizedItems = cardSection?.map((item: ItemType) => ({
        cardImage: item?.cardImage ?? null,
        title: {
          en: item?.title?.en ?? '',
          hi: item?.title?.hi ?? ''
        },
        description: {
          en: item?.description?.en ?? '',
          hi: item?.description?.hi ?? ''
        }
      }));
      setItems(normalizedItems);
    }
    hasInitialized.current = true;
  }, [cData?.design14]);

  const addItem = () => {
    setItems([
      ...items,
      {
        cardImage: null,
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

  // New function to handle input changes specifically for the items array
  const handleItemChange = (index: number, field: string, value: string) => {
    const updatedItems = [...items];

    // Handle nested fields like 'title.en', 'description.hi', etc.
    if (field.includes('.')) {
      const [mainField, subField] = field.split('.');
      updatedItems[index] = {
        ...updatedItems[index],
        [mainField]: {
          ...(updatedItems[index][mainField as keyof ItemType] as any),
          [subField]: value
        }
      };
    } else {
      updatedItems[index] = {
        ...updatedItems[index],
        [field]: value
      };
    }
    setItems(updatedItems);
    dispatch(
      updateMeditationSectionData({ 'design14.cardSection': updatedItems })
    );
  };

  const handleFileChange = (index: number, file: File | null) => {
    // Deep clone the array
    const updatedItems = [...items];

    // Clone the specific item at index
    const updatedItem = { ...updatedItems[index] };

    // Update the logoImage field (handling the mutable file object)
    updatedItem.cardImage = file;

    // Replace the modified item with the updated item
    updatedItems[index] = updatedItem;

    // Update the state and dispatch the update
    setItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        [`design14.cardSection`]: updatedItems
      })
    );
  };

  console.log('The items value is:', items);
  console.log('The cData value of Design 14 is:', cData);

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
            <CustomDropdown
              label="Section Type"
              name="design14.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design14?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design14?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design14.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="design14.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design14?.backgroundSection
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
            label="Detail Alignment"
            name="design14.detailSection.detailAlignment"
            required={true}
            placeholder="Select Title Alignment"
            value={
              (cData as IMeditationSection)?.design14?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IMeditationSection)?.design14?.detailSection
                ?.detailAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design14.detailSection.detailAlignment',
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
                      (cData as IMeditationSection)?.design14?.detailSection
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
                      (cData as IMeditationSection)?.design14?.detailSection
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
                      (cData as IMeditationSection)?.design14?.detailSection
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
                      (cData as IMeditationSection)?.design14?.detailSection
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
            {/* Map through items for each card entry */}
            {items?.map((item: any, index: number) => (
              <div
                key={index}
                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
              >
                {/* Remove Button */}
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

                    {/* English Inputs - FIXED */}
                    <TabsContent value="english">
                      <div className="pb-4">
                        <CustomTextField
                          name={`item.title.en.${index}`}
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={item.title?.en || ''}
                          onChange={(e) =>
                            handleItemChange(index, 'title.en', e.target.value)
                          }
                        />
                      </div>
                      <div className="pb-4">
                        <CustomTextField
                          name={`description.en`}
                          label="Card Description (English)"
                          placeholder="Enter Description in English"
                          value={item.description?.en || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'description.en',
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs - FIXED */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextField
                          name={`title.hi`}
                          label="Card Title (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.title?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(index, 'title.hi', e.target.value)
                          }
                        />
                      </div>
                      <div className="pb-4">
                        <CustomTextField
                          name={`description.hi`}
                          label="Card Description (Hindi)"
                          placeholder="Enter Description in Hindi"
                          value={item.description?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'description.hi',
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* File Upload for Logo Image */}
                <FormItem className="space-y-3">
                  <FormLabel>Card Image</FormLabel>
                  {typeof item.cardImage !== 'string' && (
                    <FileUploader
                      value={item.cardImage ? [item.cardImage] : []}
                      onValueChange={(value) => {
                        if (Array.isArray(value)) {
                          handleFileChange(index, value[0] || null);
                        }
                        return value;
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                  )}

                  {/* Optional Preview if needed */}
                  {typeof item.cardImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.cardImage} />
                    </div>
                  )}
                </FormItem>
              </div>
            ))}

            {/* Add Button */}
            <div className="flex justify-center">
              <Button
                type="button"
                onClick={addItem}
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
