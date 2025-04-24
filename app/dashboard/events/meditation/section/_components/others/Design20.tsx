'use client';
import React, { useState, useEffect } from 'react';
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

export default function Design20({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();
  const [design20HeadingBelowImage, setDesign20HeadingBelowImage] =
    useState<File | null>(null);
  const [detailSection, setDetailSection] = useState<any[]>([]);

  useEffect(() => {
    if (cData?.design20?.detailSection) {
      setDetailSection(cData.design20.detailSection);
    } else {
      const defaultCard = {
        cardImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' },
        buttonLabel: { en: '', hi: '' },
        buttonLogoImage: null,
        buttonBgColor: '',
        buttonLabelColor: '',
        buttonAlignment: 'center',
        buttonLink: '',
        buttonActive: false
      };
      setDetailSection([defaultCard]);
      dispatch(
        updateMeditationSectionData({
          'design20.detailSection': [defaultCard]
        })
      );
    }
  }, [cData?.design20?.detailSection, dispatch]);

  const updatedetailSection = (updatedItems: any[]) => {
    setDetailSection(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design20.detailSection': updatedItems
      })
    );
  };

  const handleAddDetailSection = () => {
    const newCard = {
      cardImage: null,
      title: { en: '', hi: '' },
      description: { en: '', hi: '' },
      buttonLabel: { en: '', hi: '' },
      buttonLogoImage: null,
      buttonBgColor: '',
      buttonLabelColor: '',
      buttonAlignment: 'center',
      buttonLink: '',
      buttonActive: false
    };
    updatedetailSection([...detailSection, newCard]);
  };

  const handleRemoveDetailSectionData = (index: number) => {
    if (detailSection.length <= 1) {
      // Ensure at least one card remains
      return;
    }

    const updatedList = detailSection.filter((_, i) => i !== index);
    updatedetailSection(updatedList);
  };

  const handleNestedFieldChange = (
    index: number,
    field: string,
    lang: string,
    value: any
  ) => {
    const updatedItems = [...detailSection];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: {
        ...updatedItems[index][field],
        [lang]: value
      }
    };
    updatedetailSection(updatedItems);
  };

  const handleFieldChange = (index: number, key: string, value: any) => {
    const updatedItems = [...detailSection];
    updatedItems[index] = {
      ...updatedItems[index],
      [key]: value
    };
    updatedetailSection(updatedItems);
  };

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
              value={cData?.scrollCSSId || ''}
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
              name="design20.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design20?.backgroundSection
                  ?.color || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design20.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design20?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design20?.backgroundSection
                  ?.sectionType || 'container'
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design20.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>

      {/* Heading Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
        </CardHeader>
        <CardContent>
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
                    name="design20.headingSection.title.en"
                    label="Title English"
                    value={
                      (cData as IMeditationSection)?.design20?.headingSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design20.headingSection.title.en',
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
                    name="design20.headingSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IMeditationSection)?.design20?.headingSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design20.headingSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>
            </Tabs>
            <FormItem className="space-y-3">
              <FormLabel>Below Image</FormLabel>
              <FileUploader
                value={
                  design20HeadingBelowImage ? [design20HeadingBelowImage] : []
                }
                onValueChange={(newFiles: any) => {
                  setDesign20HeadingBelowImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design20.headingSection.belowImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.design20?.headingSection
                  ?.belowImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IMeditationSection)?.design20?.headingSection
                          ?.belowImage
                      }
                    />
                  </div>
                )}
              </>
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
          <div className="mt-8">
            <form className="space-y-8">
              {detailSection.map((item, index) => (
                <div
                  key={index}
                  className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
                >
                  {detailSection.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon"
                      onClick={() => handleRemoveDetailSectionData(index)}
                      className="absolute right-2 top-2 z-10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}

                  <FormItem className="mt-4 space-y-3">
                    <FormLabel>Card Image</FormLabel>
                    <FileUploader
                      value={item.cardImage ? [item.cardImage] : []}
                      onValueChange={(newFiles) =>
                        handleFieldChange(
                          index,
                          'cardImage',
                          (newFiles as File[])[0] || null
                        )
                      }
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof item.cardImage === 'string' && item.cardImage && (
                      <div className="max-h-48 space-y-4">
                        <FileViewCard existingImageURL={item.cardImage} />
                      </div>
                    )}

                    <div className="mt-5 flex items-center gap-10">
                      <FormLabel className="mb-5 text-sm font-normal">
                        Display Button
                      </FormLabel>
                      <Switch
                        className="!m-0"
                        checked={item.buttonActive || false}
                        onCheckedChange={(checked) =>
                          handleFieldChange(index, 'buttonActive', checked)
                        }
                        aria-label="Toggle Active Status"
                      />
                    </div>

                    {item.buttonActive && (
                      <>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          <CustomTextField
                            name={`buttonLink_${index}`}
                            label="Button Link"
                            value={item.buttonLink || ''}
                            onChange={(e) =>
                              handleFieldChange(
                                index,
                                'buttonLink',
                                e.target.value
                              )
                            }
                          />

                          <CustomDropdown
                            label="Button Alignment"
                            name={`buttonAlignment_${index}`}
                            required={true}
                            placeholder="Select Button Alignment"
                            value={item.buttonAlignment || 'center'}
                            defaultValue={item.buttonAlignment || 'center'}
                            data={[
                              { _id: 'left', name: 'Left' },
                              { _id: 'right', name: 'Right' },
                              { _id: 'center', name: 'Center' }
                            ]}
                            onChange={(value) =>
                              handleFieldChange(
                                index,
                                'buttonAlignment',
                                value.value
                              )
                            }
                          />

                          <CustomTextField
                            name={`buttonLabelColor_${index}`}
                            label="Button Label Color"
                            type="color"
                            value={item.buttonLabelColor || ''}
                            onChange={(e) =>
                              handleFieldChange(
                                index,
                                'buttonLabelColor',
                                e.target.value
                              )
                            }
                          />

                          <CustomTextField
                            name={`buttonBgColor_${index}`}
                            label="Button Background Color"
                            type="color"
                            value={item.buttonBgColor || ''}
                            onChange={(e) =>
                              handleFieldChange(
                                index,
                                'buttonBgColor',
                                e.target.value
                              )
                            }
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
                            name={`title_en_${index}`}
                            label="Title English"
                            value={item.title?.en || ''}
                            onChange={(value) =>
                              handleNestedFieldChange(
                                index,
                                'title',
                                'en',
                                value
                              )
                            }
                          />
                          <CustomTextEditor
                            name={`description_en_${index}`}
                            label="Short Description English"
                            placeholder="Enter Short Description English"
                            value={item.description?.en || ''}
                            onChange={(value) =>
                              handleNestedFieldChange(
                                index,
                                'description',
                                'en',
                                value
                              )
                            }
                          />
                          {item.buttonActive && (
                            <CustomTextField
                              name={`buttonLabel_en_${index}`}
                              label="Button Label English"
                              value={item.buttonLabel?.en || ''}
                              onChange={(e) =>
                                handleNestedFieldChange(
                                  index,
                                  'buttonLabel',
                                  'en',
                                  e.target.value
                                )
                              }
                            />
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="hindi">
                        <div className="space-y-3">
                          <CustomTextEditor
                            name={`title_hi_${index}`}
                            label="Title Hindi"
                            value={item.title?.hi || ''}
                            onChange={(value) =>
                              handleNestedFieldChange(
                                index,
                                'title',
                                'hi',
                                value
                              )
                            }
                          />
                          <CustomTextEditor
                            name={`description_hi_${index}`}
                            label="Short Description Hindi"
                            placeholder="Enter Short Description Hindi"
                            value={item.description?.hi || ''}
                            onChange={(value) =>
                              handleNestedFieldChange(
                                index,
                                'description',
                                'hi',
                                value
                              )
                            }
                          />
                          {item.buttonActive && (
                            <CustomTextField
                              name={`buttonLabel_hi_${index}`}
                              label="Button Label Hindi"
                              value={item.buttonLabel?.hi || ''}
                              onChange={(e) =>
                                handleNestedFieldChange(
                                  index,
                                  'buttonLabel',
                                  'hi',
                                  e.target.value
                                )
                              }
                            />
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </FormItem>
                </div>
              ))}

              <div className="flex justify-center">
                <Button
                  type="button"
                  onClick={handleAddDetailSection}
                  variant="outline"
                  className="flex items-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Add Card
                </Button>
              </div>
            </form>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
