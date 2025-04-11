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

export default function Design7({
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
  const [design7BackgroundImage, setDesign7BackgroundImage] =
    useState<File | null>(null);
  const [Design7DetailSectionBtImage, setDesign7DetailSectionBtImage] =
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
  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>Section</CardTitle>
        </CardHeader>
        <CustomDropdown
          label="Section Type"
          name="Design7.sectiontype"
          required={true}
          placeholder="Select Section Type"
          value={(cData as IAnnuallySection)?.Design7?.sectiontype}
          defaultValue={(cData as IAnnuallySection)?.Design7?.sectiontype || ''}
          data={[
            { _id: 'full', name: 'Full' },
            { _id: 'container', name: 'Contanier' }
          ]}
          onChange={(value) =>
            handleInputChange({
              target: {
                name: 'Design7.sectiontype',
                value: value.value
              }
            })
          }
        />{' '}
      </Card>
      {/* Background Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <CustomTextField
                className="pb-3"
                name="design7.backgroundSection.sequence"
                label="Sequence"
                type="number"
                value={
                  (cData as IAnnuallySection)?.design7?.backgroundSection
                    ?.sequence || ''
                }
                onChange={handleInputChange}
              />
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
              />{' '}
              <>
                {typeof (cData as IAnnuallySection)?.design7?.backgroundSection
                  ?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design7
                            ?.backgroundSection?.backgroundImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
              <CustomTextField
                name="design7.backgroundSection.scrollCSSId"
                label="Scroll CSS ID"
                value={
                  (cData as IAnnuallySection)?.design7?.backgroundSection
                    ?.scrollCSSId
                }
                type="text"
                onChange={handleInputChange}
              />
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
                  <CustomTextEditor
                    name="design7.detailSection.shortDescription.en"
                    label="Short Description English"
                    placeholder="Enter short description english"
                    value={
                      (cData as IAnnuallySection)?.design7?.detailSection
                        ?.shortDescription?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design7.detailSection.shortDescription.en',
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
                  <CustomTextEditor
                    name="design7.detailSection.shortDescription.hi"
                    label="Short Description Hindi"
                    placeholder="Enter short description hindi"
                    value={
                      (cData as IAnnuallySection)?.design7?.detailSection
                        ?.shortDescription?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design7.detailSection.shortDescription.hi',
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

      {/* Extra Details List Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>Cards</CardTitle>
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
                          name=""
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={
                            (cData as IAnnuallySection)?.design7?.logoSection
                              ?.logoTitle?.en || ''
                          }
                          onChange={handleInputChange}
                        />
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextField
                          name={`items[${index}].title.hi`}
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

                {/* File Upload for Logo Image */}
                <FormItem className="mt-4 space-y-3">
                  <FormLabel>Card Image</FormLabel>
                  <FileUploader
                    value={item.logoImage ? [item.logoImage] : []}
                    onValueChange={(newFiles) => {
                      const updatedItems = [...items];
                      updatedItems[index] = {
                        ...updatedItems[index],
                        logoImage: newFiles[0] || null
                      };
                      setItems(updatedItems);
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                  {typeof item.logoImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.logoImage} />
                    </div>
                  )}

                  <CardContent>
                    <div className="itmes-center mt-5 flex gap-10">
                      <FormLabel className="mb-5 text-sm font-normal">
                        Display Button
                      </FormLabel>
                      <Switch
                        className="!m-0"
                        checked={
                          (cData as IAnnuallySection)?.Design7?.detailSection
                            ?.buttonActive
                        }
                        // onCheckedChange={handleToggle}
                        onCheckedChange={(checked: any) =>
                          handleInputChange({
                            target: {
                              type: 'checkbox',
                              name: 'Design7.detailSection.buttonActive',
                              checked
                            }
                          })
                        }
                        aria-label="Toggle Active Status"
                      />
                    </div>
                    {(cData as IAnnuallySection)?.Design7?.detailSection
                      ?.buttonActive && (
                      <>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                          {/* Button Link */}
                          <CustomTextField
                            name="Design7.detailSection.buttonLink"
                            label="Button Link"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.buttonLink || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Button Alignment */}
                          <CustomDropdown
                            label="Button Alignment"
                            name="Design7.detailSection.buttonAlignment"
                            required={true}
                            placeholder="Select Button Alignment Type"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.buttonAlignment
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
                                  name: 'Design7.detailSection.buttonAlignment',
                                  value: value.value
                                }
                              })
                            }
                          />
                          {/* Button Label Color */}
                          <CustomTextField
                            name="Design7.detailSection.buttonLabelColor"
                            label="Button Label Color"
                            type="color"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.buttonLabelColor || ''
                            }
                            onChange={handleInputChange}
                          />

                          {/* Button Background Color */}
                          <CustomTextField
                            name="Design7.detailSection.buttonBackgroundColor"
                            label="Button Background Color"
                            type="color"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.buttonBackgroundColor || ''
                            }
                            onChange={handleInputChange}
                          />
                        </div>

                        <FormItem className="space-y-3">
                          <FormLabel>Button Logo Image</FormLabel>
                          <FileUploader
                            value={
                              Design7DetailSectionBtImage
                                ? [Design7DetailSectionBtImage]
                                : []
                            }
                            onValueChange={(newFiles: any) => {
                              setDesign7DetailSectionBtImage(
                                newFiles[0] || null
                              );
                              handleInputChange({
                                target: {
                                  name: 'Design7.detailSection.buttonLogoImage',
                                  type: 'file',
                                  files: newFiles
                                }
                              });
                            }}
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />{' '}
                          <>
                            {typeof (cData as IAnnuallySection)?.Design7
                              ?.detailSection?.buttonLogoImage === 'string' && (
                              <>
                                <div className="max-h-48 space-y-4">
                                  <FileViewCard
                                    existingImageURL={
                                      (cData as IAnnuallySection)?.Design7
                                        ?.detailSection?.buttonLogoImage
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </>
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
                            name="Design7.detailSection.title.en"
                            label="Title English"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.title?.en || ''
                            }
                            onChange={(value: any) =>
                              handleInputChange({
                                target: {
                                  name: 'Design7.detailSection.title.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                          <CustomTextEditor
                            name="Design7.detailSection.description.en"
                            // control={form.control}
                            label="Description English"
                            placeholder="Enter Description English"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.description?.en
                            }
                            onChange={(value: any) =>
                              handleInputChange({
                                target: {
                                  name: 'Design7.detailSection.description.en',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                        </div>
                        {(cData as IAnnuallySection)?.Design7?.detailSection
                          ?.buttonActive && (
                          <CustomTextField
                            name="Design7.detailSection.buttonLabel.en"
                            label="Button Label English"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.buttonLabel?.en || ''
                            }
                            onChange={handleInputChange}
                          />
                        )}
                      </TabsContent>

                      <TabsContent value="hindi">
                        <div className="space-y-3">
                          <CustomTextEditor
                            name="Design7.detailSection.title.hi"
                            label="Title Hindi"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.title?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'Design7.detailSection.title.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                          <CustomTextEditor
                            name="Design7.detailSection.description.hi"
                            label="Description Hindi"
                            placeholder="Enter Description Hindi"
                            value={
                              (cData as IAnnuallySection)?.Design7
                                ?.detailSection?.description?.hi || ''
                            }
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'Design7.detailSection.description.hi',
                                  value: value,
                                  type: 'text'
                                }
                              })
                            }
                          />
                          {(cData as IAnnuallySection)?.Design7?.detailSection
                            ?.buttonActive && (
                            <CustomTextField
                              name="Design7.detailSection.buttonLabel.hi"
                              label="Button Label Hindi"
                              value={
                                (cData as IAnnuallySection)?.Design7
                                  ?.detailSection?.buttonLabel?.hi || ''
                              }
                              onChange={handleInputChange}
                            />
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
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
                Add Card
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
