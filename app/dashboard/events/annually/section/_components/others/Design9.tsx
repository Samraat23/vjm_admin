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

export default function Design9({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design9DetailSectionBtImage, setDesign9DetailSectionBtImage] =
    useState<File | null>(null);
  const [design9BackgroundImage, setDesign9BackgroundImage] =
    useState<File | null>(null);
  const [design9LeftImage, setDesign9LeftImage] = useState<File | null>(null);
  const [design9RightImage, setDesign9RightImage] = useState<File | null>(null);
  return (
    <>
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
                name="design9.backgroundSection.sequence"
                label="Sequence"
                type="number"
                value={
                  (cData as IAnnuallySection)?.design9?.backgroundSection
                    ?.sequence || ''
                }
                onChange={handleInputChange}
              />
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design9BackgroundImage ? [design9BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign9BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design9.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IAnnuallySection)?.design9?.backgroundSection
                  ?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design9
                            ?.backgroundSection?.backgroundImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
              <CustomTextField
                name="design9.backgroundSection.scrollCSSId"
                label="Scroll CSS ID"
                value={
                  (cData as IAnnuallySection)?.design9?.backgroundSection
                    ?.scrollCSSId
                }
                type="text"
                onChange={handleInputChange}
              />
              <CustomTextField
                name="design9.backgroundSection.name"
                label="Name"
                value={(cData as IAnnuallySection)?.design9?.name}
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
            // control={form.control}
            label="Detail Alignment"
            name="design9.detailSection.detailAlignment"
            required={true}
            placeholder="Select Content Type"
            value={
              (cData as IAnnuallySection)?.design9?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design9?.detailSection
                ?.detailAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' },
              { _id: 'bottom', name: 'Bottom' },
              { _id: 'top', name: 'Top' }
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

          {(cData as IAnnuallySection)?.design9?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design9.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design9.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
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
                        name: 'design9.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design9.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design9.detailSection.buttonLabelColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design9DetailSectionBtImage
                      ? [design9DetailSectionBtImage]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign9DetailSectionBtImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (cData as IAnnuallySection)?.design9?.detailSection
                    ?.buttonLogoImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IAnnuallySection)?.design9?.detailSection
                              ?.buttonLogoImage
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
                  name="design9.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection?.title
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
                  name="design9.detailSection.shortDescription.en"
                  // control={form.control}
                  label="Short Description English"
                  placeholder="Enter short description english"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.shortDescription?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.shortDescription.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
              {(cData as IAnnuallySection)?.design9?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design9.detailSection.buttonLabel.hi"
                  label="Button Label Hindi"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.buttonLabel?.hi || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design9.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection?.title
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
                  name="design9.detailSection.shortDescription.hi"
                  label="Short Description Hindi"
                  placeholder="Enter short description hindi"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.shortDescription?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.shortDescription.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IAnnuallySection)?.design9?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design9.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design9?.detailSection
                        ?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
          <div className="mt-3 space-y-3">
            <CustomTextField
              name="design9.backgroundSection.appleLink"
              label="Apple Link"
              value={(cData as IAnnuallySection)?.design9?.appleLink}
              type="text"
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design9.backgroundSection.googleLink"
              label="Google Link"
              value={(cData as IAnnuallySection)?.design9?.googleLink}
              type="text"
              onChange={handleInputChange}
            />
          </div>
          <div className="mt-3 space-y-3">
            <FormLabel>Left Image</FormLabel>
            <FileUploader
              value={design9LeftImage ? [design9LeftImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign9LeftImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design9.leftImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />{' '}
            <>
              {typeof (cData as IAnnuallySection)?.design9?.leftImage ===
                'string' && (
                <>
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design9?.leftImage
                      }
                    />
                  </div>
                </>
              )}
            </>
            <FormLabel>Right Image</FormLabel>
            <FileUploader
              value={design9RightImage ? [design9RightImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign9RightImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design9.rightImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />{' '}
            <>
              {typeof (cData as IAnnuallySection)?.design9?.rightImage ===
                'string' && (
                <>
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design9?.rightImage
                      }
                    />
                  </div>
                </>
              )}
            </>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
