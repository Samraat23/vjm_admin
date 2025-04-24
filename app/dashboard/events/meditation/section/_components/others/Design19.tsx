'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { Switch } from '@/components/ui/switch';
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

export default function Design19({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useAppDispatch();
  const [backgroundImage, setBackgroundImage] = useState<File | null>(null);

  type ItemType = {
    cardImage: File | string | null;
    title: { en: string; hi: string };
    location: { en: string; hi: string };
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      cardImage: null,
      title: { en: '', hi: '' },
      location: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  React.useEffect(() => {
    if (!cData?.design19) return;
    if (hasInitialized.current) return;

    const cardSection = cData?.design19?.cardSection;

    if (!Array.isArray(cardSection) || cardSection?.length === 0) {
      const defaultItem: ItemType = {
        cardImage: null,
        title: {
          en: '',
          hi: ''
        },
        location: {
          en: '',
          hi: ''
        }
      };
      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({ 'design19.cardSection': [defaultItem] })
      );
    } else {
      const normalizedItems = cardSection?.map((item: ItemType) => ({
        cardImage: item?.cardImage ?? null,
        title: {
          en: item?.title?.en ?? '',
          hi: item?.title?.hi ?? ''
        },
        location: {
          en: item?.location?.en ?? '',
          hi: item?.location?.hi ?? ''
        }
      }));
      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design19]);

  const addItem = () => {
    setItems([
      ...items,
      {
        cardImage: null,
        title: { en: '', hi: '' },
        location: { en: '', hi: '' }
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
      updateMeditationSectionData({ 'design19.cardSection': updatedItems })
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
        [`design19.cardSection`]: updatedItems
      })
    );
  };

  console.log('The items value is design19:', items);
  console.log('The cData value of Design 19 is:', cData);

  return (
    <>
      {/* Basic Detail Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BASIC DETAIL SECTION</CardTitle>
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
              value={(cData as IMeditationSection)?.scrollCSSId || ''}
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
              name="design19.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design19?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design19?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design19.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={backgroundImage ? [backgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setBackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design19.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.design19
                  ?.backgroundSection?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design19
                            ?.backgroundSection?.backgroundImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
          </form>
        </CardContent>
      </Card>
      {/* Extra Details List Section */}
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
                          name={`item.location.en.${index}`}
                          label="Card Location (English)"
                          placeholder="Enter Location in English"
                          value={item.location?.en || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'location.en',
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
                          name={`item.location.hi.${index}`}
                          label="Card Location (Hindi)"
                          placeholder="Enter Location in Hindi"
                          value={item.location?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'location.hi',
                              e.target.value
                            )
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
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
