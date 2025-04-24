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
import { useAppDispatch } from '@/redux/hooks';
import { Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design29({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useAppDispatch();
  const [design6FeaturedImage, setDesign6FeaturedImage] = useState<File | null>(
    null
  );

  type cardType = {
    title: { en: string; hi: string };
  };

  const [items, setItems] = useState<cardType[]>([
    {
      title: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  React.useEffect(() => {
    if (!cData?.design29) return;
    if (hasInitialized.current) return;

    const cardSection = cData.design29.cardSection;

    if (!Array.isArray(cardSection) || cardSection.length === 0) {
      const defaultItem: cardType = {
        title: { en: '', hi: '' }
      };

      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design29.cardSection': [defaultItem]
        })
      );
    } else {
      const normalizedItems = cardSection.map((item: any) => ({
        title: {
          en: item.title?.en ?? '',
          hi: item.title?.hi ?? ''
        }
      }));

      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design29]);

  const addItem = () => {
    const newItems = [
      ...items,
      {
        title: { en: '', hi: '' }
      }
    ];
    setItems(newItems);
    dispatch(updateMeditationSectionData({ 'design29.cardSection': newItems }));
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
              description: { en: '', hi: '' },
              buttonLabel: { en: '', hi: '' },
              buttonAlignment: 'left' as 'left' | 'right' | 'center',
              buttonBgColor: '',
              buttonLabelColor: '',
              buttonActive: false,
              buttonLink: ''
            }
          ];

    setItems(finalItems);
    dispatch(
      updateMeditationSectionData({ 'design29.cardSection': finalItems })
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
      updateMeditationSectionData({ 'design29.cardSection': updatedItems })
    );
  };

  console.log('🧩 Items Design 7:', items);
  console.log('📦 cData Design 7:', cData);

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
              name="design29.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design29?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design29?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design29.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design29.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="backgroundBgColor"
              value={
                (cData as IMeditationSection)?.design29?.backgroundSection
                  ?.backgroundBgColor || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Featured Image Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>FEATURED IMAGE SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <FormLabel>Featured Image</FormLabel>
              <FileUploader
                value={design6FeaturedImage ? [design6FeaturedImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign6FeaturedImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design29.featuredImageSection.featuredImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design29
                  ?.featuredImageSection?.featuredImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design29
                            ?.featuredImageSection?.featuredImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <CustomDropdown
              label="Image Alignment"
              name="design29.featuredImageSection.imageAlignment"
              required={true}
              placeholder="Select Content Type"
              value={
                (cData as IMeditationSection)?.design29?.featuredImageSection
                  ?.imageAlignment
              }
              defaultValue={
                (cData as IMeditationSection)?.design29?.featuredImageSection
                  ?.imageAlignment || ''
              }
              data={[
                { _id: 'left', name: 'Left' },
                { _id: 'right', name: 'right' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design29.featuredImageSection.imageAlignment',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>

      {/* Detail Section 4*/}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="itmes-center mt-5 flex gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IMeditationSection)?.design29?.detailSection
                  ?.buttonActive
              }
              // onCheckedChange={handleToggle}
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design29.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IMeditationSection)?.design29?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design29.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design29.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.buttonAlignment
                  }
                  defaultValue={''}
                  data={[
                    { _id: 'left', name: 'Left' },
                    { _id: 'right', name: 'Right' },
                    { _id: 'center', name: 'Center' }
                  ]}
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design29.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design29.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design29.detailSection.buttonLabelColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>
            </>
          )}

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
                  name="design29.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design29.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design29.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter Description English"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design29.detailSection.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
              {(cData as IMeditationSection)?.design29?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design29.detailSection.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design29.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design29.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design29.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter Description Hindi"
                  value={
                    (cData as IMeditationSection)?.design29?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design29.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IMeditationSection)?.design29?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design29.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IMeditationSection)?.design29?.detailSection
                        ?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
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
                    </TabsContent>

                    {/* Hindi Inputs - FIXED */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextField
                          name={`item.title.hi.${index}`}
                          label="Card Title (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.title?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(index, 'title.hi', e.target.value)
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
