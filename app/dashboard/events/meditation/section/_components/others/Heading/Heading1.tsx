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

export default function Heading1({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [headerLeftImage, setHeaderLeftImage] = useState<File | null>(null);
  const [headerRightImage, setHeaderRightImage] = useState<File | null>(null);

  return (
    <>
      {/* Detail Section */}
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
            {/* section type  */}
            <CustomDropdown
              label="Section Type"
              name="heading1.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.heading1?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.heading1?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'heading1.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="heading1.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.heading1?.backgroundSection
                  ?.color || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Header Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <FormLabel>Left Image</FormLabel>
              <FileUploader
                value={headerLeftImage ? [headerLeftImage] : []}
                onValueChange={(newFiles: any) => {
                  setHeaderLeftImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'heading1.headerSection.leftImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.heading1?.headerSection
                  ?.leftImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.heading1?.headerSection
                            ?.leftImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
              <FormLabel className="pt-4">Right Image</FormLabel>
              <FileUploader
                value={headerRightImage ? [headerRightImage] : []}
                onValueChange={(newFiles: any) => {
                  setHeaderRightImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'heading1.headerSection.rightImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.heading1?.headerSection
                  ?.rightImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.heading1?.headerSection
                            ?.rightImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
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
                    name="heading1.headerSection.title.en"
                    label="Title English"
                    value={
                      (cData as IMeditationSection)?.heading1?.headerSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading1.headerSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="heading1.headerSection.shortDescription.en"
                    label="Short Description English"
                    placeholder="Enter short description english"
                    value={
                      (cData as IMeditationSection)?.heading1?.headerSection
                        ?.shortDescription?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading1.headerSection.shortDescription.en',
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
                    name="heading1.headerSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IMeditationSection)?.heading1?.headerSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'heading1.headerSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="heading1.headerSection.shortDescription.hi"
                    label="Short Description Hindi"
                    placeholder="Enter Short description hindi"
                    value={
                      (cData as IMeditationSection)?.heading1?.headerSection
                        ?.shortDescription?.hi || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading1.headerSection.shortDescription.hi',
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
    </>
  );
}
