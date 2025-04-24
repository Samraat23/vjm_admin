'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';
import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';

export default function Design4({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design4FeaturedImage, setDesign4FeaturedImage] = useState<File | null>(
    null
  );
  const [design4DetailSectionBtImage, setDesign4DetailSectionBtImage] =
    useState<File | null>(null);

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
              name="design4.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design4?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design4?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design4.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design4.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design4?.backgroundSection
                  ?.color || ''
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
                value={design4FeaturedImage ? [design4FeaturedImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign4FeaturedImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design4.featuredImageSection.featuredImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design4
                  ?.featuredImageSection?.featuredImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design4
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
              name="design4.featuredImageSection.imageAlignment"
              required={true}
              placeholder="Select Content Type"
              value={
                (cData as IMeditationSection)?.design4?.featuredImageSection
                  ?.imageAlignment
              }
              defaultValue={
                (cData as IMeditationSection)?.design4?.featuredImageSection
                  ?.imageAlignment || ''
              }
              data={[
                { _id: 'left', name: 'Left' },
                { _id: 'right', name: 'Right' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design4.featuredImageSection.imageAlignment',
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
                (cData as IMeditationSection)?.design4?.detailSection
                  ?.buttonActive
              }
              // onCheckedChange={handleToggle}
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design4.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IMeditationSection)?.design4?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design4.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design4.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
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
                        name: 'design4.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design4.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design4.detailSection.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design4DetailSectionBtImage
                      ? [design4DetailSectionBtImage]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign4DetailSectionBtImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design4.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (cData as IMeditationSection)?.design4?.detailSection
                    ?.buttonLogoImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IMeditationSection)?.design4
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
                  name="design4.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design4.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design4.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter Description English"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design4.detailSection.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
              {(cData as IMeditationSection)?.design4?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design4.detailSection.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design4.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design4.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design4.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter Description Hindi"
                  value={
                    (cData as IMeditationSection)?.design4?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design4.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IMeditationSection)?.design4?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design4.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IMeditationSection)?.design4?.detailSection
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
    </>
  );
}
