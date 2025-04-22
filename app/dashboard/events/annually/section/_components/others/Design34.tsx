'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import CustomDropdown from '@/utils/CustomDropdown';

export default function Design34({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  console.log('The cData value is design 34 is:', cData);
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
              value={(cData as IAnnuallySection)?.scrollCSSId || ''}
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
              name="design34.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design34?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IAnnuallySection)?.design34?.backgroundSection
                  ?.sectionType
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design34.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>
    </>
  );
}
