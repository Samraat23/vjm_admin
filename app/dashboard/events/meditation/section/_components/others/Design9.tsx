'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { FormItem, FormLabel } from '@/components/ui/form';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design9({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [detailAlignImage, setDetailAlignImage] = useState<File | null>(null);
  const [mainFeaturedImage, setMainFeaturedImage] = useState<File | null>(null);

  console.log('The cData value is Design 9 is:', cData);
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

      {/* background Image */}
      <Card className="mb-16">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Section Type"
              name="design9.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design9?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design9?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design9.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <CustomTextField
                name="design9.backgroundSection.backgroundBgColor"
                label="Background Color"
                type="color"
                value={
                  (cData as IMeditationSection)?.design9?.backgroundSection
                    ?.backgroundBgColor || ''
                }
                onChange={handleInputChange}
              />
            </FormItem>
          </form>
        </CardContent>
      </Card>
      {/* detail section        */}

      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomDropdown
            label="Detail Alignment"
            name="design9.detailSection.detailAlignment"
            required={true}
            placeholder="Select Alignment Type"
            value={
              (cData as IMeditationSection)?.design9?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IMeditationSection)?.design9?.detailSection
                ?.detailAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design9.detailSection.detailAlignment',
                  value: value.value
                }
              })
            }
          />

          <div className="mt-3 space-y-3">
            <CustomTextField
              name="design9.detailSection.appleLink"
              label="Apple Link"
              value={
                (cData as IMeditationSection)?.design9?.detailSection
                  ?.appleLink || ''
              }
              type="text"
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design9.detailSection.googleLink"
              label="Google Link"
              value={
                (cData as IMeditationSection)?.design9?.detailSection
                  ?.googleLink || ''
              }
              type="text"
              onChange={handleInputChange}
            />
          </div>

          <div className="mt-3 space-y-3">
            <FormLabel>Detail Align Image</FormLabel>
            <FileUploader
              value={detailAlignImage ? [detailAlignImage] : []}
              onValueChange={(newFiles: any) => {
                setDetailAlignImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design9.detailSection.detailAlignImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IMeditationSection)?.design9?.detailSection
                ?.detailAlignImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IMeditationSection)?.design9?.detailSection
                        ?.detailAlignImage
                    }
                  />
                </div>
              )}
            </>

            <FormLabel>Main Featured Image</FormLabel>
            <FileUploader
              value={mainFeaturedImage ? [mainFeaturedImage] : []}
              onValueChange={(newFiles: any) => {
                setMainFeaturedImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design9.detailSection.mainFeaturedImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IMeditationSection)?.design9?.detailSection
                ?.mainFeaturedImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IMeditationSection)?.design9?.detailSection
                        ?.mainFeaturedImage
                    }
                  />
                </div>
              )}
            </>
          </div>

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
                  name="design9.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design9?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design9.detailSection.description.en"
                  label="Description English"
                  placeholder="Enter description in English"
                  value={
                    (cData as IMeditationSection)?.design9?.detailSection
                      ?.description?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.description.en',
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
                  name="design9.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design9?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design9.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description in Hindi"
                  value={
                    (cData as IMeditationSection)?.design9?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.description.hi',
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
