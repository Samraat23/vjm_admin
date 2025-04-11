'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { FormItem, FormLabel } from '@/components/ui/form';

export default function Design5({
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
            <CustomTextField
              name="design5.backgroundSection.sequence"
              label="Sequence"
              type="number"
              value={
                (cData as IAnnuallySection)?.design5?.backgroundSection
                  ?.sequence || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design5.backgroundSection.scrollCSSId"
              label="Scroll CSS ID"
              value={
                (cData as IAnnuallySection)?.design5?.backgroundSection
                  ?.scrollCSSId
              }
              type="text"
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design5.backgroundSection.title"
              label="Name"
              type="text"
              value={
                (cData as IAnnuallySection)?.design5?.backgroundSection
                  ?.title || ''
              }
              onChange={handleInputChange}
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
                  (cData as IAnnuallySection)?.design5?.featuredVideoSection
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
