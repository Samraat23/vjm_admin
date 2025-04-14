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

export default function Heading1({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  return (
    <>
      {/* Background Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Section Type"
              name="heading3.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.heading3?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.heading3?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'heading3.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="heading3.backgroundSection.name"
              label="Name"
              value={
                (cData as IAnnuallySection)?.heading3?.backgroundSection?.name
              }
              type="text"
              onChange={handleInputChange}
            />

            <CustomTextField
              name="heading3.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.heading3?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="heading3.backgroundSection.sequence"
              label="Sequence"
              type="number"
              value={
                (cData as IAnnuallySection)?.heading3?.backgroundSection
                  ?.sequence || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="heading3.backgroundSection.scrollCSSId"
              label="Scroll CSS ID"
              value={
                (cData as IAnnuallySection)?.heading3?.backgroundSection
                  ?.scrollCSSId
              }
              type="text"
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Header Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION 3</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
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
                    name="heading3.headerSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.heading3?.headerSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading3.headerSection.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="heading3.headerSection.shortDescription.en"
                    label="Short Description English"
                    placeholder="Enter short description english"
                    value={
                      (cData as IAnnuallySection)?.heading3?.headerSection
                        ?.shortDescription?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading3.headerSection.shortDescription.en',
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
                    name="heading3.headerSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.heading3?.headerSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'heading3.headerSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="heading3.headerSection.shortDescription.hi"
                    label="Short Description Hindi"
                    placeholder="Enter Short description hindi"
                    value={
                      (cData as IAnnuallySection)?.heading3?.headerSection
                        ?.shortDescription?.hi || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'heading3.headerSection.shortDescription.hi',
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
