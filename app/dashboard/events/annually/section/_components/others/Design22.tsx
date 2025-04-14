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

export default function Design22({
  cData,
  items,
  handleInputChange,
  setItems
}: {
  cData: any;
  items: any;
  handleInputChange: any;
  setItems: any;
}) {
  const [design22DetailSectionBtImage, setDesign22DetailSectionBtImage] =
    useState<File | null>(null);

  const addItem = () => {
    setItems([
      ...items,
      {
        driveImage: null,
        cardTitle: { en: '', hi: '' }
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
      {/* Basic Detail Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BASIC DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomTextField
              name="design22.basicDetailSection.name"
              label="Design Name"
              type="text"
              value={cData?.design22?.basicDetailSection?.name || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design22.basicDetailSection.sequence"
              label="Sequence"
              type="number"
              value={cData?.design22?.basicDetailSection?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design22.basicDetailSection.scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design22?.basicDetailSection?.scrollCSSId || ''}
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
              name="design22.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design22?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design22.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design22?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design22?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design22.backgroundSection.sectiontype.name',
                    value: value.value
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
                    name="design22.detailSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design22?.detailSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design22.detailSection.title.en',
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
                    name="design22.detailSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design22?.detailSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design22.detailSection.title.hi',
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

          <div className="itmes-center mt-5 flex gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design22?.detailSection
                  ?.buttonActive
              }
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design22.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design22?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design22.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design22?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design22.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design22?.detailSection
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
                        name: 'design22.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />

                {/* Button Label Color */}
                <CustomTextField
                  name="design22.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design22?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design22.detailSection.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design22?.detailSection
                      ?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              {/* Button Label Tabs */}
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
                    <CustomTextField
                      name="design22.detailSection.buttonLabel.en"
                      label="Button Label English"
                      value={
                        (cData as IAnnuallySection)?.design22?.detailSection
                          ?.buttonLabel?.en || ''
                      }
                      onChange={handleInputChange}
                    />
                  </div>
                </TabsContent>

                <TabsContent value="hindi">
                  <div className="space-y-3">
                    <CustomTextField
                      name="design22.detailSection.buttonLabel.hi"
                      label="Button Label Hindi"
                      value={
                        (cData as IAnnuallySection)?.design22?.detailSection
                          ?.buttonLabel?.hi || ''
                      }
                      onChange={handleInputChange}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <FormItem className="mt-4 space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design22DetailSectionBtImage
                      ? [design22DetailSectionBtImage]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign22DetailSectionBtImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design22.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                {typeof (cData as IAnnuallySection)?.design22?.detailSection
                  ?.buttonLogoImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design22?.detailSection
                          ?.buttonLogoImage
                      }
                    />
                  </div>
                )}
              </FormItem>
            </>
          )}
        </CardContent>
      </Card>

      {/* Drive Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DRIVE SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Map through items for each drive entry */}
            {items?.map((item: any, index: any) => (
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

                {/* Card Title Tabs */}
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
                      <CustomTextField
                        name={`items[${index}].cardTitle.en`}
                        label="Card Title English"
                        value={item.cardTitle?.en || ''}
                        onChange={(e) => {
                          const updatedItems = [...items];
                          updatedItems[index] = {
                            ...updatedItems[index],
                            cardTitle: {
                              ...updatedItems[index].cardTitle,
                              en: e.target.value
                            }
                          };
                          setItems(updatedItems);
                        }}
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="hindi">
                    <div className="space-y-3">
                      <CustomTextField
                        name={`items[${index}].cardTitle.hi`}
                        label="Card Title Hindi"
                        value={item.cardTitle?.hi || ''}
                        onChange={(e) => {
                          const updatedItems = [...items];
                          updatedItems[index] = {
                            ...updatedItems[index],
                            cardTitle: {
                              ...updatedItems[index].cardTitle,
                              hi: e.target.value
                            }
                          };
                          setItems(updatedItems);
                        }}
                      />
                    </div>
                  </TabsContent>
                </Tabs>

                {/* File Upload for Drive Image */}
                <FormItem className="mt-4 space-y-3">
                  <FormLabel>Drive Image</FormLabel>
                  <FileUploader
                    value={item.driveImage ? [item.driveImage] : []}
                    onValueChange={(newFiles) => {
                      const updatedItems = [...items];
                      updatedItems[index] = {
                        ...updatedItems[index],
                        driveImage: (newFiles as File[])[0] || null
                      };
                      setItems(updatedItems);
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                  {typeof item.driveImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.driveImage} />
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
                Add Drive Item
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
