'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { FormItem, FormLabel } from '@/components/ui/form';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design23({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [deskBackgroundImage, setDeskBackgroundImage] = useState<File | null>(
    null
  );
  const [mobBackgroundImage, setMobBackgroundImage] = useState<File | null>(
    null
  );

  console.log('The cData value in Design 23:', cData);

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
            <CustomDropdown
              label="Section Type"
              name="design23.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design23?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design23?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design23.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel className="pt-4">Desktop Background Image</FormLabel>
              <FileUploader
                value={deskBackgroundImage ? [deskBackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDeskBackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design23.backgroundSection.deskBackgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.design23
                  ?.backgroundSection?.deskBackgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design23
                            ?.backgroundSection?.deskBackgroundImage
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <FormItem className="space-y-3">
              <FormLabel className="pt-4">
                Mobile Background Image (Website)
              </FormLabel>
              <FileUploader
                value={mobBackgroundImage ? [mobBackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setMobBackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design23.backgroundSection.mobBackgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IMeditationSection)?.design23
                  ?.backgroundSection?.mobBackgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IMeditationSection)?.design23
                            ?.backgroundSection?.mobBackgroundImage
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
    </>
  );
}
