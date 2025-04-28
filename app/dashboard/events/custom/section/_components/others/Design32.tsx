'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { ICustomSection } from '@/redux/slices/events/custom/utils/customSectionSlice';
import CustomDropdown from '@/utils/CustomDropdown';

export default function Design32({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  console.log('The cData value is design 32 is:', cData);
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
              value={(cData as ICustomSection)?.name || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={(cData as ICustomSection)?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              value={(cData as ICustomSection)?.scrollCSSId || ''}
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
              name="design32.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as ICustomSection)?.design32?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as ICustomSection)?.design32?.backgroundSection
                  ?.sectionType
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design32.backgroundSection.sectionType',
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
