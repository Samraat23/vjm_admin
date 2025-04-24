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

export default function Design7({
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
    buttonActive: Boolean;
    buttonLink: string;
    buttonAlignment: 'left' | 'right' | 'center';
    buttonLabelColor: string;
    buttonBgColor: string;
    title: { en: string; hi: string };
    description: { en: string; hi: string };
    buttonLabel: { en: string; hi: string };
  };

  const [items, setItems] = useState<cardType[]>([
    {
      cardImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' },
      buttonLabel: { en: '', hi: '' },
      buttonAlignment: 'left',
      buttonBgColor: '',
      buttonLabelColor: '',
      buttonActive: false,
      buttonLink: ''
    }
  ]);

  const hasInitialized = React.useRef(false);

  useEffect(() => {
    if (!cData?.design7) return;
    if (hasInitialized.current) return;

    const cardSection = cData.design7.cardSection;

    if (!Array.isArray(cardSection) || cardSection.length === 0) {
      const defaultItem: cardType = {
        cardImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' },
        buttonLabel: { en: '', hi: '' },
        buttonAlignment: 'left',
        buttonBgColor: '',
        buttonLabelColor: '',
        buttonActive: false,
        buttonLink: ''
      };

      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design7.cardSection': [defaultItem]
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
        },
        buttonLabel: {
          en: item?.buttonLabel?.en ?? '',
          hi: item.buttonLabel?.hi ?? ''
        },
        buttonActive: item?.buttonActive ?? false,
        buttonLink: item?.buttonLink ?? '',
        buttonLabelColor: item?.buttonLabelColor ?? '',
        buttonBgColor: item?.buttonBgColor ?? '',
        buttonAlignment: item?.buttonAlignment ?? 'left'
      }));

      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design7]);

  const addItem = () => {
    const newItems = [
      ...items,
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
    setItems(newItems);
    dispatch(updateMeditationSectionData({ 'design7.cardSection': newItems }));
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
      updateMeditationSectionData({ 'design7.cardSection': finalItems })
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
      updateMeditationSectionData({ 'design7.cardSection': updatedItems })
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
          'design7.cardSection': updatedItems
        })
      );

      return updatedItems;
    });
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
              name="design7.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design7?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design7?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design7.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design7BackgroundImage ? [design7BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign7BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design7.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              {typeof (cData as IMeditationSection)?.design7?.backgroundSection
                ?.backgroundImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IMeditationSection)?.design7?.backgroundSection
                        ?.backgroundImage
                    }
                  />
                </div>
              )}
            </FormItem>
            <CustomTextField
              name="design7.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design7?.backgroundSection
                  ?.backgroundBgColor || ''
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
            name="design7.detailSection.titleAlignment"
            required={true}
            placeholder="Select Title Alignment"
            value={
              (cData as IMeditationSection)?.design7?.detailSection
                ?.titleAlignment
            }
            defaultValue={
              (cData as IMeditationSection)?.design7?.detailSection
                ?.titleAlignment || 'center'
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' },
              { _id: 'center', name: 'Center' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design7.detailSection.titleAlignment',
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
                    name="design7.detailSection.title.en"
                    label="Title English"
                    value={
                      (cData as IMeditationSection)?.design7?.detailSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design7.detailSection.title.en',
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
                    name="design7.detailSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IMeditationSection)?.design7?.detailSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design7.detailSection.title.hi',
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

                <div className="mt-5 flex items-center gap-10">
                  <FormLabel className="text-sm font-normal">
                    Display Button
                  </FormLabel>
                  <Switch
                    className="!m-0"
                    checked={item.buttonActive}
                    onCheckedChange={(checked) =>
                      handleItemChange(index, 'buttonActive', checked)
                    }
                    aria-label="Toggle Active Status"
                  />
                </div>

                {item.buttonActive && (
                  <>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                      <CustomTextField
                        name={`buttonLink`}
                        label="Button Link"
                        value={item.buttonLink || ''}
                        onChange={(e) =>
                          handleItemChange(index, 'buttonLink', e.target.value)
                        }
                      />

                      <CustomDropdown
                        label="Button Alignment"
                        name={`buttonAlignment`}
                        required={true}
                        placeholder="Select Button Alignment"
                        value={item.buttonAlignment}
                        defaultValue={item.buttonAlignment || 'center'}
                        data={[
                          { _id: 'left', name: 'Left' },
                          { _id: 'right', name: 'Right' },
                          { _id: 'center', name: 'Center' }
                        ]}
                        onChange={(value) =>
                          handleItemChange(
                            index,
                            'buttonAlignment',
                            value.value
                          )
                        }
                      />

                      <CustomTextField
                        name={`design7.cardSection[${index}].buttonLabelColor`}
                        label="Button Label Color"
                        type="color"
                        value={item.buttonLabelColor || ''}
                        onChange={(e) =>
                          handleItemChange(
                            index,
                            'buttonLabelColor',
                            e.target.value
                          )
                        }
                      />

                      <CustomTextField
                        name={`design7.cardSection[${index}].buttonBgColor`}
                        label="Button Background Color"
                        type="color"
                        value={item.buttonBgColor || ''}
                        onChange={(e) =>
                          handleItemChange(
                            index,
                            'buttonBgColor',
                            e.target.value
                          )
                        }
                      />
                    </div>
                  </>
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
                      <CustomTextField
                        name={`item.description.en.${index}`}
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
                      {item.buttonActive && (
                        <CustomTextField
                          name={`item.buttonLabel.en.${index}`}
                          label="Button Label English"
                          value={item.buttonLabel?.en || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'buttonLabel.en',
                              e.target.value
                            )
                          }
                        />
                      )}
                    </TabsContent>

                    {/* Hindi Inputs - FIXED */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextField
                          name={`title.hi.${index}`}
                          label="Card Title (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.title?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(index, 'title.hi', e.target.value)
                          }
                        />
                        <CustomTextField
                          name={`item.description.hi.${index}`}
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
                        {item.buttonActive && (
                          <CustomTextField
                            name={`item.buttonLabel.hi.${index}`}
                            label="Button Label Hindi"
                            value={item.buttonLabel?.hi || ''}
                            onChange={(e) =>
                              handleItemChange(
                                index,
                                'buttonLabel.hi',
                                e.target.value
                              )
                            }
                          />
                        )}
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
