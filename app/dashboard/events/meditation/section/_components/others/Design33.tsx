'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design33({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [leftImage, setLeftImage] = useState<File | null>(null);
  const [midTopImage, setMidTopImage] = useState<File | null>(null);
  const [midBottomImage, setMidBottomImage] = useState<File | null>(null);
  const [rightImage, setRightImage] = useState<File | null>(null);

  console.log('The cData value in Design 33:', cData);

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
              name="design33.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design33?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design33?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design33.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design33.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design33?.backgroundSection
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
              <FormLabel>Left Featured Image</FormLabel>
              <FileUploader
                value={leftImage ? [leftImage] : []}
                onValueChange={(newFiles: any) => {
                  setLeftImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design33.featuredImageSection.leftImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design33
                  ?.featuredImageSection?.leftImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design33
                            ?.featuredImageSection?.leftImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Middle Top Featured Image</FormLabel>
              <FileUploader
                value={midTopImage ? [midTopImage] : []}
                onValueChange={(newFiles: any) => {
                  setMidTopImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design33.featuredImageSection.midTopImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design33
                  ?.featuredImageSection?.midTopImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design33
                            ?.featuredImageSection?.midTopImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Middle Bottom Featured Image</FormLabel>
              <FileUploader
                value={midBottomImage ? [midBottomImage] : []}
                onValueChange={(newFiles: any) => {
                  setMidBottomImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design33.featuredImageSection.midBottomImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design33
                  ?.featuredImageSection?.midBottomImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design33
                            ?.featuredImageSection?.midBottomImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Right Featured Image</FormLabel>
              <FileUploader
                value={rightImage ? [rightImage] : []}
                onValueChange={(newFiles: any) => {
                  setRightImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design33.featuredImageSection.rightImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design33
                  ?.featuredImageSection?.rightImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design33
                            ?.featuredImageSection?.rightImage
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

      {/* Detail 1 Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <CustomDropdown
            label="Detail Alignment"
            name="design33.detailSection.detailAlignment"
            required={true}
            placeholder="Select Title Alignment"
            value={
              (cData as IMeditationSection)?.design33?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IMeditationSection)?.design33?.detailSection
                ?.detailAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design33.detailSection.detailAlignment',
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
              <div className="space-y-3">
                <CustomTextEditor
                  name="design33.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design33?.detailSection
                      ?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design33.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design33.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IMeditationSection)?.design33?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design33.detailSection.description.en',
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
                  name="design33.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design33?.detailSection
                      ?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design33.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design33.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IMeditationSection)?.design33?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design33.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
