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

export default function Design20({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design20HeadingBelowImage, setDesign20HeadingBelowImage] =
    useState<File | null>(null);
  const [design20LeftPartImage, setDesign20LeftPartImage] =
    useState<File | null>(null);
  const [design20LeftPartButtonLogo, setDesign20LeftPartButtonLogo] =
    useState<File | null>(null);
  const [design20RightPartImage, setDesign20RightPartImage] =
    useState<File | null>(null);
  const [design20RightPartButtonLogo, setDesign20RightPartButtonLogo] =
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
              name="design20.basicDetailSection.name"
              label="Design Name"
              type="text"
              value={cData?.design20?.basicDetailSection?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design20.basicDetailSection.sequence"
              label="Sequence"
              type="number"
              value={cData?.design20?.basicDetailSection?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design20.basicDetailSection.scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design20?.basicDetailSection?.scrollCSSId || ''}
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
              name="design20.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design20?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design20.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design20?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design20?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design20.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>

      {/* Heading Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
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
                    name="design20.headingSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design20?.headingSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design20.headingSection.title.en',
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
                    name="design20.headingSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design20?.headingSection
                        ?.title?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design20.headingSection.title.hi',
                          value: value,
                          type: 'text'
                        }
                      })
                    }
                  />
                </div>
              </TabsContent>
            </Tabs>
            <FormItem className="space-y-3">
              <FormLabel>Below Image</FormLabel>
              <FileUploader
                value={
                  design20HeadingBelowImage ? [design20HeadingBelowImage] : []
                }
                onValueChange={(newFiles: any) => {
                  setDesign20HeadingBelowImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design20.headingSection.belowImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design20?.headingSection
                  ?.belowImage === 'string' && (
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design20?.headingSection
                          ?.belowImage
                      }
                    />
                  </div>
                )}
              </>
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
          {/* Left Part */}
          <CardHeader className="flex flex-row">
            <CardTitle>LEFT PART</CardTitle>
          </CardHeader>
          <FormItem className="space-y-3">
            <FormLabel>Image</FormLabel>
            <FileUploader
              value={design20LeftPartImage ? [design20LeftPartImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign20LeftPartImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design20.detailSection.leftPart.leftImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.design20?.detailSection
                ?.leftPart?.leftImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design20?.detailSection
                        ?.leftPart?.leftImage
                    }
                  />
                </div>
              )}
            </>
          </FormItem>
          <CustomDropdown
            label="Image Alignment"
            name="design20.detailSection.leftPart.imageAlignment"
            required={true}
            placeholder="Select Image Alignment"
            value={
              (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.imageAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.imageAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design20.detailSection.leftPart.imageAlignment',
                  value: value.value
                }
              })
            }
          />
          <div className="mt-5 flex items-center gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                  ?.buttonActive
              }
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design20.detailSection.leftPart.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design20.detailSection.leftPart.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design20.detailSection.leftPart.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.buttonAlignment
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
                        name: 'design20.detailSection.leftPart.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design20.detailSection.leftPart.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design20.detailSection.leftPart.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design20LeftPartButtonLogo
                      ? [design20LeftPartButtonLogo]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign20LeftPartButtonLogo(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                <>
                  {typeof (cData as IAnnuallySection)?.design20?.detailSection
                    ?.leftPart?.buttonLogoImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design20?.detailSection
                            ?.leftPart?.buttonLogoImage
                        }
                      />
                    </div>
                  )}
                </>
              </FormItem>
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
                  name="design20.detailSection.leftPart.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design20.detailSection.leftPart.description.en"
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>

              {/* button label English*/}
              {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.buttonActive && (
                <CustomTextField
                  name="design20.detailSection.leftPart.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design20.detailSection.leftPart.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design20.detailSection.leftPart.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                  ?.buttonActive && (
                  <CustomTextField
                    name="design20.detailSection.leftPart.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design20?.detailSection
                        ?.leftPart?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>

          {/* Right Part */}
          <CardHeader className="mt-8 flex flex-row">
            <CardTitle>RIGHT PART</CardTitle>
          </CardHeader>
          <FormItem className="space-y-3">
            <FormLabel>Image</FormLabel>
            <FileUploader
              value={design20RightPartImage ? [design20RightPartImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign20RightPartImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design20.detailSection.leftPart.rightPart.rightImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.design20?.detailSection
                ?.leftPart?.rightPart?.rightImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design20?.detailSection
                        ?.leftPart?.rightPart?.rightImage
                    }
                  />
                </div>
              )}
            </>
          </FormItem>
          <CustomDropdown
            label="Image Alignment"
            name="design20.detailSection.leftPart.rightPart.imageAlignment"
            required={true}
            placeholder="Select Image Alignment"
            value={
              (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.rightPart?.imageAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.rightPart?.imageAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design20.detailSection.leftPart.rightPart.imageAlignment',
                  value: value.value
                }
              })
            }
          />
          <div className="mt-5 flex items-center gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                  ?.rightPart?.buttonActive
              }
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design20.detailSection.leftPart.rightPart.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
            ?.rightPart?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design20.detailSection.leftPart.rightPart.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design20.detailSection.leftPart.rightPart.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.buttonAlignment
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
                        name: 'design20.detailSection.leftPart.rightPart.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design20.detailSection.leftPart.rightPart.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design20.detailSection.leftPart.rightPart.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design20RightPartButtonLogo
                      ? [design20RightPartButtonLogo]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign20RightPartButtonLogo(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.rightPart.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                <>
                  {typeof (cData as IAnnuallySection)?.design20?.detailSection
                    ?.leftPart?.rightPart?.buttonLogoImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design20?.detailSection
                            ?.leftPart?.rightPart?.buttonLogoImage
                        }
                      />
                    </div>
                  )}
                </>
              </FormItem>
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
                  name="design20.detailSection.leftPart.rightPart.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.title?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.rightPart.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design20.detailSection.leftPart.rightPart.description.en"
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.rightPart.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>

              {/* button label English*/}
              {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                ?.rightPart?.buttonActive && (
                <CustomTextField
                  name="design20.detailSection.leftPart.rightPart.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design20.detailSection.leftPart.rightPart.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.title?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.rightPart.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design20.detailSection.leftPart.rightPart.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IAnnuallySection)?.design20?.detailSection
                      ?.leftPart?.rightPart?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design20.detailSection.leftPart.rightPart.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IAnnuallySection)?.design20?.detailSection?.leftPart
                  ?.rightPart?.buttonActive && (
                  <CustomTextField
                    name="design20.detailSection.leftPart.rightPart.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design20?.detailSection
                        ?.leftPart?.rightPart?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </>
  );
}
