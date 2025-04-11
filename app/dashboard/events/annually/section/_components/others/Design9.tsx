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

export default function Design9({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design9BackgroundImage, setDesign9BackgroundImage] =
    useState<File | null>(null);
  const [design9LeftImage, setDesign9LeftImage] = useState<File | null>(null);
  const [design9RightImage, setDesign9RightImage] = useState<File | null>(null);

  return (
    <>
      <Card>
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>Section</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomDropdown
            label="Section Type"
            name="design9.sectiontype.name"
            required={true}
            placeholder="Select Section Type"
            value={(cData as IAnnuallySection)?.design9?.sectiontype?.name}
            defaultValue={
              (cData as IAnnuallySection)?.design9?.sectiontype?.name || ''
            }
            data={[
              { _id: 'full', name: 'Full' },
              { _id: 'container', name: 'Container' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design9.sectiontype.name',
                  value: value.value
                }
              })
            }
          />
        </CardContent>
      </Card>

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
                      name: 'design9.backgroundSection.value',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design9?.backgroundSection
                  ?.value === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design9?.backgroundSection
                          ?.value
                      }
                    />
                  </div>
                )}
              </>
              <CustomTextField
                name="design9.backgroundSection.scrollCSSId"
                label="Scroll CSS ID"
                value={
                  (cData as IAnnuallySection)?.design9?.backgroundSection
                    ?.scrollCSSId || ''
                }
                type="text"
                onChange={handleInputChange}
              />
              <CustomTextField
                name="design9.backgroundSection.name"
                label="Name"
                value={
                  (cData as IAnnuallySection)?.design9?.backgroundSection
                    ?.name || ''
                }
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
            label="Detail Alignment"
            name="design9.detailSection.detailAlignment"
            required={true}
            placeholder="Select Alignment Type"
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
                  name="design9.detailSection.description.en"
                  label="Description English"
                  placeholder="Enter description in English"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.description?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.description.en',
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
                  name="design9.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description in Hindi"
                  value={
                    (cData as IAnnuallySection)?.design9?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design9.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-3 space-y-3">
            <CustomTextField
              name="design9.detailSection.appleLink"
              label="Apple Link"
              value={
                (cData as IAnnuallySection)?.design9?.detailSection
                  ?.appleLink || ''
              }
              type="text"
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design9.detailSection.googleLink"
              label="Google Link"
              value={
                (cData as IAnnuallySection)?.design9?.detailSection
                  ?.googleLink || ''
              }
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
                    name: 'design9.detailSection.leftImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.design9?.detailSection
                ?.leftImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design9?.detailSection
                        ?.leftImage
                    }
                  />
                </div>
              )}
            </>

            <FormLabel>Right Image</FormLabel>
            <FileUploader
              value={design9RightImage ? [design9RightImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign9RightImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design9.detailSection.rightImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.design9?.detailSection
                ?.rightImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design9?.detailSection
                        ?.rightImage
                    }
                  />
                </div>
              )}
            </>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
