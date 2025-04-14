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

export default function Design21({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design21ButtonLogoImage, setDesign21ButtonLogoImage] =
    useState<File | null>(null);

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
              name="design21.basicDetailSection.name"
              label="Design Name"
              type="text"
              value={cData?.design21?.basicDetailSection?.name || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design21.basicDetailSection.sequence"
              label="Sequence"
              type="number"
              value={cData?.design21?.basicDetailSection?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design21.basicDetailSection.scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design21?.basicDetailSection?.scrollCSSId || ''}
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
              name="design21.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design21?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design21.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design21?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design21?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design21.backgroundSection.sectiontype.name',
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
        <div className=" px-5 ">
          <CustomTextField
            name="design21.detailSection.phoneNumber"
            label="Phone Number"
            type="text"
            value={
              (cData as IAnnuallySection)?.design21?.detailSection
                ?.phoneNumber || ''
            }
            onChange={handleInputChange}
          />
        </div>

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
                  name="design21.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design21.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextField
                  name="design21.detailSection.name.en"
                  label="Name English"
                  type="text"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.name
                      ?.en || ''
                  }
                  onChange={handleInputChange}
                />
                <CustomTextField
                  name="design21.detailSection.email.en"
                  label="Email English"
                  type="text"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.email
                      ?.en || ''
                  }
                  onChange={handleInputChange}
                />
              </div>
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design21.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design21.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextField
                  name="design21.detailSection.name.hi"
                  label="Name Hindi"
                  type="text"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.name
                      ?.hi || ''
                  }
                  onChange={handleInputChange}
                />
                <CustomTextField
                  name="design21.detailSection.email.hi"
                  label="Email Hindi"
                  type="text"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection?.email
                      ?.hi || ''
                  }
                  onChange={handleInputChange}
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-8 flex items-center gap-10">
            <FormLabel className="text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design21?.detailSection
                  ?.buttonActive
              }
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design21.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>

          {(cData as IAnnuallySection)?.design21?.detailSection
            ?.buttonActive && (
            <>
              <div className="mt-4 space-y-8">
                <Tabs defaultValue="english" className="w-full">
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
                    <CustomTextField
                      name="design21.detailSection.buttonLabel.en"
                      label="Button Label English"
                      value={
                        (cData as IAnnuallySection)?.design21?.detailSection
                          ?.buttonLabel?.en || ''
                      }
                      onChange={handleInputChange}
                    />
                  </TabsContent>

                  <TabsContent value="hindi">
                    <CustomTextField
                      name="design21.detailSection.buttonLabel.hi"
                      label="Button Label Hindi"
                      value={
                        (cData as IAnnuallySection)?.design21?.detailSection
                          ?.buttonLabel?.hi || ''
                      }
                      onChange={handleInputChange}
                    />
                  </TabsContent>
                </Tabs>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design21.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design21.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection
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
                        name: 'design21.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />

                {/* Button Label Color */}
                <CustomTextField
                  name="design21.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design21.detailSection.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design21?.detailSection
                      ?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="mt-4 space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design21ButtonLogoImage ? [design21ButtonLogoImage] : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign21ButtonLogoImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design21.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />

                {typeof (cData as IAnnuallySection)?.design21?.detailSection
                  ?.buttonLogoImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design21?.detailSection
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
    </>
  );
}
