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

export default function Design28({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [firstImage, setFirstImage] = useState<File | null>(null);
  const [secondImage, setSecondImage] = useState<File | null>(null);
  const [thirdImage, setThirdImage] = useState<File | null>(null);
  const [fourthImage, setFourthImage] = useState<File | null>(null);
  const [fifthImage, setFifthImage] = useState<File | null>(null);

  console.log('The cData value in Design 28:', cData);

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
              name="design28.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design28?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design28?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design28.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design28.backgroundSection.backgroundBgColor"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design28?.backgroundSection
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
              <FormLabel>First Featured Image</FormLabel>
              <FileUploader
                value={firstImage ? [firstImage] : []}
                onValueChange={(newFiles: any) => {
                  setFirstImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design28.featuredImageSection.firstImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design28
                  ?.featuredImageSection?.firstImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design28
                            ?.featuredImageSection?.firstImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Second Featured Image</FormLabel>
              <FileUploader
                value={secondImage ? [secondImage] : []}
                onValueChange={(newFiles: any) => {
                  setSecondImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design28.featuredImageSection.secondImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design28
                  ?.featuredImageSection?.secondImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design28
                            ?.featuredImageSection?.secondImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Third Featured Image</FormLabel>
              <FileUploader
                value={thirdImage ? [thirdImage] : []}
                onValueChange={(newFiles: any) => {
                  setThirdImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design28.featuredImageSection.thirdImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design28
                  ?.featuredImageSection?.thirdImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design28
                            ?.featuredImageSection?.thirdImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Fourth Featured Image</FormLabel>
              <FileUploader
                value={fourthImage ? [fourthImage] : []}
                onValueChange={(newFiles: any) => {
                  setFourthImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design28.featuredImageSection.fourthImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design28
                  ?.featuredImageSection?.fourthImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design28
                            ?.featuredImageSection?.fourthImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel>Fifth Featured Image</FormLabel>
              <FileUploader
                value={fifthImage ? [fifthImage] : []}
                onValueChange={(newFiles: any) => {
                  setFifthImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design28.featuredImageSection.fifthImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IMeditationSection)?.design28
                  ?.featuredImageSection?.fifthImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design28
                            ?.featuredImageSection?.fifthImage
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
                    name="design28.featuredImageSection.title.en"
                    label="Title English"
                    value={
                      (cData as IMeditationSection)?.design28
                        ?.featuredImageSection?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design28.featuredImageSection.title.en',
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
                    name="design28.featuredImageSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IMeditationSection)?.design28
                        ?.featuredImageSection?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design28.featuredImageSection.title.hi',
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

      {/* Detail 1 Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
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
                  name="design28.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IMeditationSection)?.design28?.detailSection
                      ?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design28.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design28.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IMeditationSection)?.design28?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design28.detailSection.description.en',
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
                  name="design28.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IMeditationSection)?.design28?.detailSection
                      ?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design28.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design28.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IMeditationSection)?.design28?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design28.detailSection.description.hi',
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
