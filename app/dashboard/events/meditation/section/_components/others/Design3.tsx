'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';

export default function Design3({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();
  const [design3BackgroundImage, setDesign3BackgroundImage] =
    useState<File | null>(null);

  type ItemType = {
    logoImage: File | string | null;
    title: { en: string; hi: string };
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      logoImage: null,
      title: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  useEffect(() => {
    if (!cData?.design3) return;
    if (hasInitialized.current) return;

    const logoSection = cData.design3.logoSection;

    if (!Array.isArray(logoSection) || logoSection.length === 0) {
      const defaultItem: ItemType = {
        logoImage: null,
        title: { en: '', hi: '' }
      };

      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design3.logoSection': [defaultItem]
        })
      );
    } else {
      const normalizedItems = logoSection.map((item: any) => ({
        logoImage: item.logoImage ?? null,
        title: {
          en: item.title?.en ?? '',
          hi: item.title?.hi ?? ''
        }
      }));

      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design3]);

  const addItem = () => {
    const newItems = [
      ...items,
      {
        logoImage: null,
        title: { en: '', hi: '' }
      }
    ];
    setItems(newItems);
    dispatch(updateMeditationSectionData({ 'design3.logoSection': newItems }));
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);

    // Ensure at least one item remains
    const finalItems =
      updatedItems.length > 0
        ? updatedItems
        : [{ logoImage: null, title: { en: '', hi: '' } }];

    setItems(finalItems);
    dispatch(
      updateMeditationSectionData({ 'design3.logoSection': finalItems })
    );
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const updatedItems = [...items];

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
      updateMeditationSectionData({ 'design3.logoSection': updatedItems })
    );
  };

  const handleFileChange = (index: number, file: File | null) => {
    const updatedItems = [...items];
    updatedItems[index] = {
      ...updatedItems[index],
      logoImage: file
    };

    setItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design3.logoSection': updatedItems
      })
    );
  };

  console.log('🧩 Items:', items);
  console.log('📦 cData:', cData);

  return (
    <>
      {/* BASIC SECTION */}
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
              value={cData?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={cData?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              type="text"
              value={cData?.scrollCSSId || ''}
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* BACKGROUND SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Section Type  */}
            <CustomDropdown
              label="Section Type"
              name="design3.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design3?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design3?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design3.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design3BackgroundImage ? [design3BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign3BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design3.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design3
                  ?.backgroundSection?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design3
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

      {/* DETAIL SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomDropdown
            label="Title Alignment"
            name="design3.detailSection.titleAlignment"
            required
            placeholder="Select Title Alignment"
            value={cData?.design3?.detailSection?.titleAlignment}
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design3.detailSection.titleAlignment',
                  value: value.value
                }
              })
            }
          />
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
              <CustomTextEditor
                name="design3.detailSection.title.en"
                label="Title English"
                value={cData?.design3?.detailSection?.title?.en || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.title.en',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design3.detailSection.description.en"
                label="Description English"
                value={cData?.design3?.detailSection?.description?.en || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.description.en',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
            </TabsContent>

            <TabsContent value="hindi">
              <CustomTextEditor
                name="design3.detailSection.title.hi"
                label="Title Hindi"
                value={cData?.design3?.detailSection?.title?.hi || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.title.hi',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design3.detailSection.description.hi"
                label="Description Hindi"
                value={cData?.design3?.detailSection?.description?.hi || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.description.hi',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Logo Details List Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>LOGO SECTION</CardTitle>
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
                  <FormLabel>Logo Image</FormLabel>
                  <FileUploader
                    value={
                      typeof item.logoImage === 'string'
                        ? []
                        : item.logoImage
                        ? [item.logoImage]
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
                  {typeof item.logoImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.logoImage} />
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
                          label="Logo Title (English)"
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
                          name={`title.hi`}
                          label="Logo Title (Hindi)"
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
                Add Logo Image
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
