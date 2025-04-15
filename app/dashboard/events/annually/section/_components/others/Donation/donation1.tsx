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
import { Switch } from '@/components/ui/switch';

export default function Donation({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [donationBackgroundImage, setDonationBackgroundImage] =
    useState<File | null>(null);
  const [donationLeftImage, setDonationLeftImage] = useState<File | null>(null);
  const [donationRightImage, setDonationRightImage] = useState<File | null>(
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
              name="donation.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.donation?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.donation?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'donation.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="donation.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.donation?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>ACCOUNT DETAIL</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Section Alignment"
              name="donation.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.donation?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.donation?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'left', name: 'Left' },
                { _id: 'right', name: 'Right' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'donation.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />

            <FormLabel>Background Image</FormLabel>
            <FileUploader
              value={donationBackgroundImage ? [donationBackgroundImage] : []}
              onValueChange={(newFiles: any) => {
                setDonationBackgroundImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'donation.backgroundSection.value',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.donation?.backgroundSection
                ?.value === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.donation?.backgroundSection
                        ?.value
                    }
                  />
                </div>
              )}
            </>

            <div className="itmes-center mt-5 flex gap-10">
              <FormLabel className="mb-5 text-sm font-normal">
                Display Button
              </FormLabel>
              <Switch
                className="!m-0"
                checked={
                  (cData as IAnnuallySection)?.donation?.detailSection
                    ?.buttonActive
                }
                // onCheckedChange={handleToggle}
                onCheckedChange={(checked: any) =>
                  handleInputChange({
                    target: {
                      type: 'checkbox',
                      name: 'donation.detailSection.buttonActive',
                      checked
                    }
                  })
                }
                aria-label="Toggle Active Status"
              />
            </div>
            {(cData as IAnnuallySection)?.donation?.detailSection
              ?.buttonActive && (
              <>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {/* Button Link */}
                  <CustomTextField
                    name="donation.detailSection.buttonLink"
                    label="Button Link"
                    value={
                      (cData as IAnnuallySection)?.donation?.detailSection
                        ?.buttonLink || ''
                    }
                    onChange={handleInputChange}
                  />

                  {/* Button Alignment */}
                  <CustomDropdown
                    label="Button Alignment"
                    name="donation.detailSection.buttonAlignment"
                    required={true}
                    placeholder="Select Button Alignment Type"
                    value={
                      (cData as IAnnuallySection)?.donation?.detailSection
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
                          name: 'donation.detailSection.buttonAlignment',
                          value: value.value
                        }
                      })
                    }
                  />
                  {/* Button Label Color */}
                  <CustomTextField
                    name="donation.detailSection.buttonLabelColor"
                    label="Button Label Color"
                    type="color"
                    value={
                      (cData as IAnnuallySection)?.donation?.detailSection
                        ?.buttonLabelColor || ''
                    }
                    onChange={handleInputChange}
                  />

                  {/* Button Background Color */}
                  <CustomTextField
                    name="donation.detailSection.buttonLabelColor"
                    label="Button Background Color"
                    type="color"
                    value={
                      (cData as IAnnuallySection)?.donation?.detailSection
                        ?.buttonLabelColor || ''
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
                    name="donation.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.donation?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'donation.title.en',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="donation.description.en"
                    label="description English"
                    value={
                      (cData as IAnnuallySection)?.donation?.description?.en ||
                      ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'donation.description.en',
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
                    name="donation.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.donation?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'donation.faqTitle.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                  <CustomTextEditor
                    name="donation.description.hi"
                    label="description Hindi"
                    value={
                      (cData as IAnnuallySection)?.donation?.description?.hi ||
                      ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'donation.faqTitle.description.hi',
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
