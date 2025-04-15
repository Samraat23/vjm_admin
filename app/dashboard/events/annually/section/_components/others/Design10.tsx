'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { FormItem, FormLabel } from '@/components/ui/form';

export default function Design10({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design10BackgroundImage, setDesign10BackgroundImage] =
    useState<File | null>(null);
  const [design10LeftImage, setDesign10LeftImage] = useState<File | null>(null);
  const [design10RightImage, setDesign10RightImage] = useState<File | null>(
    null
  );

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
              value={(cData as IAnnuallySection)?.name || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={(cData as IAnnuallySection)?.sequence || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              value={(cData as IAnnuallySection)?.scrollCSSId}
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
              name="design10.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design10?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design10?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design10.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="design10.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design10?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>
    </>
  );
}
