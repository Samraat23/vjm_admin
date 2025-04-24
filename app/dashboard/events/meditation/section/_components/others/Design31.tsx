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

export default function Design31({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [backgroundImage, setBackgroundImage] = useState<File | null>(null);
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);

  console.log('The Design31 cData value is:', cData);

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
              name="design31.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design31?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design31?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design31.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={backgroundImage ? [backgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setBackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design31.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design31
                  ?.backgroundSection?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design31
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

      {/* Detail Section 4*/}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <FormItem className="space-y-3">
            <FormLabel>Featured Image</FormLabel>
            <FileUploader
              value={featuredImage ? [featuredImage] : []}
              onValueChange={(newFiles: any) => {
                setFeaturedImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design31.detailSection.featuredImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />{' '}
            <>
              {typeof (cData as IMeditationSection)?.design31?.detailSection
                ?.featuredImage === 'string' && (
                <>
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IMeditationSection)?.design31?.detailSection
                          ?.featuredImage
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
                  name="design31.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design31?.detailSection
                      ?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design31.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design31.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter Description English"
                  value={
                    (cData as IMeditationSection)?.design31?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design31.detailSection.description.en',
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
                  name="design31.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design31?.detailSection
                      ?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design31.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design31.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter Description Hindi"
                  value={
                    (cData as IMeditationSection)?.design31?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design31.detailSection.description.hi',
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
