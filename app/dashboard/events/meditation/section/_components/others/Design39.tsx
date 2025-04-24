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
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design39({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [featuredImage, setFeaturedImage] = React.useState<File | null>(null);

  console.log('The cData value design39  is:', cData);

  return (
    <>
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
              name="design39.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design39?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design39?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design39.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design39.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design39?.backgroundSection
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
                value={featuredImage ? [featuredImage] : []}
                onValueChange={(newFiles: any) => {
                  setFeaturedImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design39.featuredImageSection.featuredImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design39
                  ?.featuredImageSection?.featuredImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design39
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
              name="design39.featuredImageSection.imageAlignment"
              required={true}
              placeholder="Select Content Type"
              value={
                (cData as IMeditationSection)?.design39?.featuredImageSection
                  ?.imageAlignment
              }
              defaultValue={
                (cData as IMeditationSection)?.design39?.featuredImageSection
                  ?.imageAlignment || ''
              }
              data={[
                { _id: 'left', name: 'Left' },
                { _id: 'center', name: 'Center' },
                { _id: 'right', name: 'Right' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design39.featuredImageSection.imageAlignment',
                    value: value.value
                  }
                })
              }
            />
            {(cData as IMeditationSection)?.design39?.featuredImageSection
              ?.imageAlignment === 'center' && (
              <CustomDropdown
                label="Image Position"
                name="position"
                defaultValue="top"
                data={[
                  { name: 'Top', _id: 'top' },
                  { name: 'Bottom', _id: 'bottom' }
                ]}
                value={
                  (cData as IMeditationSection)?.design39?.featuredImageSection
                    ?.imagePosition || ''
                }
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design39.featuredImageSection.imagePosition',
                      value: value.value
                    }
                  })
                }
              />
            )}
          </form>
        </CardContent>
      </Card>

      {/* Detail Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <>
            <Tabs defaultValue="English" className="mt-4 w-full">
              <TabsList className="flex w-full space-x-2 p-0">
                <TabsTrigger
                  value="English"
                  className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                >
                  English
                </TabsTrigger>
                <TabsTrigger
                  value="Hindi"
                  className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                >
                  Hindi
                </TabsTrigger>
              </TabsList>

              <TabsContent value="English">
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.title.en"
                    // control={form.control}
                    label="Title"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.title?.en || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.description.en"
                    // control={form.control}
                    label="Description"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.description?.en || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.description.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.quotes.en"
                    // control={form.control}
                    label="Quote"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.quotes?.en || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.quotes.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.subTitle.en"
                    // control={form.control}
                    label="SubTitle"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.subTitle?.en || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.subTitle.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>

              <TabsContent value="Hindi">
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.title.en"
                    // control={form.control}
                    label="Title"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.description.hi"
                    // control={form.control}
                    label="Description"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.description?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.description.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.quotes.hi"
                    // control={form.control}
                    label="Quote"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.quotes?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.quotes.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
                <div className="mb-4">
                  <CustomTextEditor
                    name="design39.detailSection.subTitle.hi"
                    // control={form.control}
                    label="SubTitle"
                    value={
                      (cData as IMeditationSection)?.design39?.detailSection
                        ?.subTitle?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design39.detailSection.subTitle.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>
            </Tabs>
          </>
        </CardContent>
      </Card>
    </>
  );
}
