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
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design27({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();
  const [design7BackgroundImage, setDesign7BackgroundImage] =
    useState<File | null>(null);

  type cardType = {
    cardImage: File | string | null;
    title: { en: string; hi: string };
    description: { en: string; hi: string };
  };

  const [items, setItems] = useState<cardType[]>([
    {
      cardImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  useEffect(() => {
    if (!cData?.design27) return;
    if (hasInitialized.current) return;

    const cardSection = cData.design27.cardSection;

    if (!Array.isArray(cardSection) || cardSection.length === 0) {
      const defaultItem: cardType = {
        cardImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      };

      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design27.cardSection': [defaultItem]
        })
      );
    } else {
      const normalizedItems = cardSection.map((item: any) => ({
        cardImage: item.cardImage ?? null,
        title: {
          en: item.title?.en ?? '',
          hi: item.title?.hi ?? ''
        },
        description: {
          en: item.description?.en ?? '',
          hi: item.description?.hi ?? ''
        }
      }));

      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design27]);

  const addItem = () => {
    const newItems = [
      ...items,
      {
        cardImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      }
    ];
    setItems(newItems);
    dispatch(updateMeditationSectionData({ 'design27.cardSection': newItems }));
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);

    // Ensure at least one item remains
    const finalItems =
      updatedItems.length > 0
        ? updatedItems
        : [
            {
              cardImage: null,
              title: { en: '', hi: '' },
              description: { en: '', hi: '' }
            }
          ];

    setItems(finalItems);
    dispatch(
      updateMeditationSectionData({ 'design27.cardSection': finalItems })
    );
  };

  const handleItemChange = (
    index: number,
    field: string,
    value: string | boolean
  ) => {
    const updatedItems = [...items];

    if (field.includes('.')) {
      const [mainField, subField] = field.split('.');
      updatedItems[index] = {
        ...updatedItems[index],
        [mainField]: {
          ...(updatedItems[index][mainField as keyof cardType] as any),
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
      updateMeditationSectionData({ 'design27.cardSection': updatedItems })
    );
  };

  const handleFileChange = (index: number, file: File | null) => {
    console.log('The HandleFileChange Value is:', index, file);
    setItems((prevItems) => {
      const updatedItems = [...prevItems];
      updatedItems[index] = {
        ...updatedItems[index],
        cardImage: file
      };

      dispatch(
        updateMeditationSectionData({
          'design27.cardSection': updatedItems
        })
      );

      return updatedItems;
    });
  };

  console.log('🧩 Items Design 27:', items);
  console.log('📦 cData Design 27:', cData);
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
              name="design27.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design27?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design27?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design27.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design27.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="backgroundBgColor"
              value={
                (cData as IMeditationSection)?.design27?.backgroundSection
                  ?.backgroundBgColor || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Card Section */}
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
                {/* File Upload for Card Image */}
                <FormItem className="space-y-3">
                  <FormLabel>Card Image</FormLabel>
                  <FileUploader
                    value={
                      typeof item.cardImage === 'string'
                        ? []
                        : item.cardImage
                        ? [item.cardImage]
                        : []
                    }
                    onValueChange={(value) => {
                      if (Array.isArray(value)) {
                        handleFileChange(index, value[0] || null);
                      }
                      return value;
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />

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
                        <CustomTextEditor
                          name={`item.title.en.${index}`}
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={item.title?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'title.en', value)
                          }
                        />
                        <CustomTextEditor
                          name={`item.description.en.${index}`}
                          label="Card Description (English)"
                          placeholder="Enter Description in English"
                          value={item.description?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'description.en', value)
                          }
                        />
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs - FIXED */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextEditor
                          name={`item.title.en.${index}`}
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={item.title?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'title.en', value)
                          }
                        />

                        <CustomTextEditor
                          name={`item.description.en.${index}`}
                          label="Card Description (English)"
                          placeholder="Enter Description in English"
                          value={item.description?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'description.en', value)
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
                Add Card
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
