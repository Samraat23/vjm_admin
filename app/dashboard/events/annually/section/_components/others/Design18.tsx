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

export default function Design18({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [topImage, setTopImage] = useState<File | null>(null);
  const [featuredImage, setFeaturedImage] = useState<File | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<File | null>(null);

  console.log('The cData is the design 18 value is:', cData);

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
              name="design18.basicDetailSection.name"
              label="Design Name"
              type="text"
              value={cData?.design18?.basicDetailSection?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design18.basicDetailSection.sequence"
              label="Sequence"
              type="number"
              value={cData?.design18?.basicDetailSection?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design18.basicDetailSection.scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design18?.basicDetailSection?.scrollCSSId || ''}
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
            <CustomDropdown
              label="Section Type"
              name="design18.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design18?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IAnnuallySection)?.design18?.backgroundSection
                  ?.sectionType
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design18.backgroundSection.sectionType',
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
                      name: 'design18.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design18?.backgroundSection
                  ?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design18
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

      {/* Heading Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IAnnuallySection)?.design18?.headingSection?.active
            }
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design18.headingSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <FormLabel>Top Image</FormLabel>
              <FileUploader
                value={topImage ? [topImage] : []}
                onValueChange={(newFiles: any) => {
                  setTopImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design18.headingSection.topImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design18?.headingSection
                  ?.topImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design18?.headingSection
                            ?.topImage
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
                    name="design18.headingSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design18?.headingSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design18.headingSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design18.headingSection.description.en"
                    label="Description English"
                    placeholder="Enter description english"
                    value={
                      (cData as IAnnuallySection)?.design18?.headingSection
                        ?.description?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design18.headingSection.description.en',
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
                    name="design18.headingSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design18?.headingSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design18.headingSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="design18.headingSection.description.hi"
                    label="Description Hindi"
                    placeholder="Enter description hindi"
                    value={
                      (cData as IAnnuallySection)?.design18?.headingSection
                        ?.description?.hi || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design18.headingSection.description.hi',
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

      {/* Featured Image Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>FEATURED IMAGE SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Image Alignment"
              name="design18.featuredImageSection.imageAlignment"
              required={true}
              placeholder="Select Image Alignment"
              value={
                (cData as IAnnuallySection)?.design18?.featuredImageSection
                  ?.imageAlignment
              }
              defaultValue={
                (cData as IAnnuallySection)?.design18?.featuredImageSection
                  ?.imageAlignment || ''
              }
              data={[
                { _id: 'left', name: 'Left' },
                { _id: 'right', name: 'Right' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design18.featuredImageSection.imageAlignment',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Featured Image</FormLabel>
              <FileUploader
                value={featuredImage ? [featuredImage] : []}
                onValueChange={(newFiles: any) => {
                  setFeaturedImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design18.featuredImageSection.featuredImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design18
                  ?.featuredImageSection?.featuredImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design18
                            ?.featuredImageSection?.featuredImage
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
                    name="design18.featuredImageSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design18
                        ?.featuredImageSection?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design18.featuredImageSection.title.en',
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
                    name="design18.featuredImageSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design18
                        ?.featuredImageSection?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design18.featuredImageSection.title.hi',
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

      {/* Detail Section */}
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
                (cData as IAnnuallySection)?.design18?.detailSection
                  ?.buttonActive
              }
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design18.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design18?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design18.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design18.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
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
                        name: 'design18.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design18.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design18.detailSection.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
                      ?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>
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
                  name="design18.detailSection.eventDescription.en"
                  label="Event Description English"
                  placeholder="Enter title english"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
                      ?.eventDescription?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design18.detailSection.eventDescription.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
              {(cData as IAnnuallySection)?.design18?.detailSection
                ?.buttonActive && (
                <div className="space-y-3">
                  <CustomTextField
                    name="design18.detailSection.buttonLabel.en"
                    label="Button Label English"
                    value={
                      (cData as IAnnuallySection)?.design18?.detailSection
                        ?.buttonLabel?.en || ''
                    }
                    onChange={handleInputChange}
                  />
                </div>
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design18.detailSection.eventDescription.hi"
                  label="Event Description Hindi"
                  placeholder="Enter title hindi"
                  value={
                    (cData as IAnnuallySection)?.design18?.detailSection
                      ?.eventDescription?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design18.detailSection.eventDescription.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
              {(cData as IAnnuallySection)?.design18?.detailSection
                ?.buttonActive && (
                <div className="space-y-3">
                  <CustomTextField
                    name="design18.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design18?.detailSection
                        ?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
