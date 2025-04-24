'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { FormItem, FormLabel } from '@/components/ui/form';
import CustomDropdown from '@/utils/CustomDropdown';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design5({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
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
              name="design5.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design5?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design5?.backgroundSection
                  ?.sectionType || 'full'
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design5.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>

      {/* Featured Video Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>FEATURED VIDEO SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <CustomTextField
                name="design5.featuredVideoSection.featuredVideo"
                label="Featured Video Url"
                type="text"
                value={
                  (cData as IMeditationSection)?.design5?.featuredVideoSection
                    ?.featuredVideo || ''
                }
                onChange={handleInputChange}
              />
            </FormItem>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
