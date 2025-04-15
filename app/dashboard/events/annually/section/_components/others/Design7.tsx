'use client';
import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import {
  IAnnuallySection,
  updateAnnuallySectionData
} from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';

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
  const [design7DetailSectionBtImage, setDesign7DetailSectionBtImage] =
    useState<File | null>(null);
  const [cardSectionList, setCardSectionList] = useState<any[]>([]);

  useEffect(() => {
    if (cData?.design7?.cardSection) {
      setCardSectionList(cData.design7.cardSection);
    }
  }, [cData?.design7?.cardSection]);

  const updateCardSectionList = (updatedItems: any[]) => {
    setCardSectionList(updatedItems);
    dispatch(
      updateAnnuallySectionData({ 'design7.cardSection': updatedItems })
    );
  };

  const handleAddCardSection = () => {
    const newCard = {
      cardImage: '',
      title: { en: '', hi: '' },
      description: { en: '', hi: '' },
      buttonLabel: { en: '', hi: '' },
      buttonLogoImage: '',
      buttonBgColor: '',
      buttonLabelColor: '',
      buttonAlignment: '',
      buttonLink: '',
      buttonActive: false
    };
    updateCardSectionList([...cardSectionList, newCard]);
  };

  const handleRemoveCardSectionData = (index: number) => {
    const updatedList = cardSectionList.filter((_, i) => i !== index);
    updateCardSectionList(updatedList);
  };

  const handleNestedFieldChange = (
    index: number,
    field: string,
    lang: string,
    value: any
  ) => {
    const updatedItems = [...cardSectionList];
    updatedItems[index] = {
      ...updatedItems[index],
      [field]: {
        ...updatedItems[index][field],
        [lang]: value
      }
    };
    updateCardSectionList(updatedItems);
  };

  const handleFieldChange = (index: number, key: string, value: any) => {
    const updatedItems = [...cardSectionList];
    updatedItems[index] = {
      ...updatedItems[index],
      [key]: value
    };
    updateCardSectionList(updatedItems);
  };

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
            {/* Section Type  */}
            <CustomDropdown
              label="Section Type"
              name="design7.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design7?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IAnnuallySection)?.design7?.backgroundSection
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
              {typeof (cData as IAnnuallySection)?.design7?.backgroundSection
                ?.backgroundImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design7?.backgroundSection
                        ?.backgroundImage
                    }
                  />
                </div>
              )}
            </FormItem>
            <CustomTextField
              name="design7.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="text"
              value={
                (cData as IAnnuallySection)?.design7?.backgroundSection
                  ?.backgroundBgColor || ''
              }
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design7.backgroundSection.backgroundBgColor',
                    value: value,
                    type: 'text'
                  }
                })
              }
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
              (cData as IAnnuallySection)?.design7?.detailSection
                ?.titleAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design7?.detailSection
                ?.titleAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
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
                      (cData as IAnnuallySection)?.design7?.detailSection?.title
                        ?.en || ''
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
                      (cData as IAnnuallySection)?.design7?.detailSection?.title
                        ?.hi || ''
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
          <CardTitle>CARDS</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {cardSectionList.map((item, index) => (
              <div
                key={index}
                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
              >
                {cardSectionList.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => handleRemoveCardSectionData(index)}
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
                        (newFiles as File[])[0] || ''
                      )
                    }
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                  {typeof item.cardImage === 'string' && (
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
                      checked={item.buttonActive}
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
                          name={`design7.cardSection[${index}].buttonLink`}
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
                          name={`design7.cardSection[${index}].buttonAlignment`}
                          required={true}
                          placeholder="Select Button Alignment"
                          value={item.buttonAlignment}
                          defaultValue={item.buttonAlignment || ''}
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
                          name={`design7.cardSection[${index}].buttonLabelColor`}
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
                          name={`design7.cardSection[${index}].buttonBgColor`}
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

                      <FormItem className="space-y-3">
                        <FormLabel>Button Logo Image</FormLabel>
                        <FileUploader
                          value={
                            item.buttonLogoImage ? [item.buttonLogoImage] : []
                          }
                          onValueChange={(newFiles) =>
                            handleFieldChange(
                              index,
                              'buttonLogoImage',
                              newFiles[0] || ''
                            )
                          }
                          accept={{ 'image/*': [] }}
                          maxSize={1024 * 1024 * 2}
                        />
                        {typeof item.buttonLogoImage === 'string' && (
                          <div className="max-h-48 space-y-4">
                            <FileViewCard
                              existingImageURL={item.buttonLogoImage}
                            />
                          </div>
                        )}
                      </FormItem>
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
                          name={`design7.cardSection[${index}].title.en`}
                          label="Title English"
                          value={item.title?.en || ''}
                          onChange={(value) =>
                            handleNestedFieldChange(index, 'title', 'en', value)
                          }
                        />
                        <CustomTextEditor
                          name={`design7.cardSection[${index}].description.en`}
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
                            name={`design7.cardSection[${index}].buttonLabel.en`}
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
                          name={`design7.cardSection[${index}].title.hi`}
                          label="Title Hindi"
                          value={item.title?.hi || ''}
                          onChange={(value) =>
                            handleNestedFieldChange(index, 'title', 'hi', value)
                          }
                        />
                        <CustomTextEditor
                          name={`design7.cardSection[${index}].description.hi`}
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
                            name={`design7.cardSection[${index}].buttonLabel.hi`}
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
                onClick={handleAddCardSection}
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
