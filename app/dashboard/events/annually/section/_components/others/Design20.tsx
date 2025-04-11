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

export default function Design1({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const [design1LeftImage, setDesign1LeftImage] = useState<File | null>(null);
  const [design1RightImage, setDesign1RightImage] = useState<File | null>(null);
  const [design1FeaturedImage, setDesign1FeaturedImage] = useState<File | null>(
    null
  );
  const [design1DetailSectionBtImage, setDesign1DetailSectionBtImage] =
    useState<File | null>(null);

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
              name="design1.backgroundSection.sequence"
              label="Name"
              type="text"
              value={
                (cData as IAnnuallySection)?.design1?.backgroundSection
                  ?.sequence || ''
              }
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design1.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design1?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design1.backgroundSection.sequence"
              label="Sequence"
              type="number"
              value={
                (cData as IAnnuallySection)?.design1?.backgroundSection
                  ?.sequence || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design1.backgroundSection.scrollCSSId"
              label="Scroll CSS ID"
              value={
                (cData as IAnnuallySection)?.design1?.backgroundSection
                  ?.scrollCSSId
              }
              type="text"
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Heading Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IAnnuallySection)?.design1?.headerSection?.active
            }
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design1.headerSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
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
                    name="design1.headerSection.title.en"
                    label="Title English"
                    value={
                      (cData as IAnnuallySection)?.design1?.headerSection?.title
                        ?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design1.headerSection.title.en',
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
                    name="design1.headerSection.title.hi"
                    label="Title Hindi"
                    value={
                      (cData as IAnnuallySection)?.design1?.headerSection?.title
                        ?.hi || ''
                    }
                    onChange={(value) =>
                      handleInputChange({
                        target: {
                          name: 'design1.headerSection.title.hi',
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
                value={design1LeftImage ? [design1LeftImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign1LeftImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design1.headerSection.leftImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design1?.headerSection
                  ?.leftImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design1?.headerSection
                            ?.leftImage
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

      {/* Detail 1 Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <CardHeader className="flex flex-row ">
            <CardTitle>LEFT PART</CardTitle>
          </CardHeader>
          <FormItem className="space-y-3">
            <FormLabel>Image</FormLabel>
            <FileUploader
              value={design1FeaturedImage ? [design1FeaturedImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign1FeaturedImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design1.featuredImageSection.featuredImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />{' '}
            <>
              {typeof (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.featuredImage === 'string' && (
                <>
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design1
                          ?.featuredImageSection?.featuredImage
                      }
                    />
                  </div>
                </>
              )}
            </>
          </FormItem>
          <CustomDropdown
            label="Image Alignment"
            name="design1.featuredImageSection.imageAlignment"
            required={true}
            placeholder="Select Content Type"
            value={
              (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.imageAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.imageAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design1.featuredImageSection.imageAlignment',
                  value: value.value
                }
              })
            }
          />
          <div className="itmes-center mt-5 flex gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design1?.detailSection
                  ?.buttonActive
              }
              // onCheckedChange={handleToggle}
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design1.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design1?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design1.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design1.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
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
                        name: 'design1.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design1.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design1.detailSection.buttonLabelColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design1DetailSectionBtImage
                      ? [design1DetailSectionBtImage]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign1DetailSectionBtImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (cData as IAnnuallySection)?.design1?.detailSection
                    ?.buttonLogoImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IAnnuallySection)?.design1?.detailSection
                              ?.buttonLogoImage
                          }
                        />
                      </div>
                    </>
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
                  name="design1.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design1.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>

              {/* button label English*/}
              {(cData as IAnnuallySection)?.design1?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design1.detailSection.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design1.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design1.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IAnnuallySection)?.design1?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design1.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design1?.detailSection
                        ?.buttonLabel?.hi || ''
                    }
                    onChange={handleInputChange}
                  />
                )}
              </div>
            </TabsContent>
          </Tabs>

          <CardHeader className="flex flex-row ">
            <CardTitle>RIGHT PART</CardTitle>
          </CardHeader>
          <FormItem className="space-y-3">
            <FormLabel>Image</FormLabel>
            <FileUploader
              value={design1FeaturedImage ? [design1FeaturedImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign1FeaturedImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design1.featuredImageSection.featuredImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />{' '}
            <>
              {typeof (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.featuredImage === 'string' && (
                <>
                  <div className="max-h-48 space-y-4">
                    <FileViewCard
                      existingImageURL={
                        (cData as IAnnuallySection)?.design1
                          ?.featuredImageSection?.featuredImage
                      }
                    />
                  </div>
                </>
              )}
            </>
          </FormItem>
          <CustomDropdown
            label="Image Alignment"
            name="design1.featuredImageSection.imageAlignment"
            required={true}
            placeholder="Select Content Type"
            value={
              (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.imageAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design1?.featuredImageSection
                ?.imageAlignment || ''
            }
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design1.featuredImageSection.imageAlignment',
                  value: value.value
                }
              })
            }
          />
          <div className="itmes-center mt-5 flex gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IAnnuallySection)?.design1?.detailSection
                  ?.buttonActive
              }
              // onCheckedChange={handleToggle}
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design1.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IAnnuallySection)?.design1?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design1.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design1.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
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
                        name: 'design1.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design1.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design1.detailSection.buttonLabelColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={
                    design1DetailSectionBtImage
                      ? [design1DetailSectionBtImage]
                      : []
                  }
                  onValueChange={(newFiles: any) => {
                    setDesign1DetailSectionBtImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (cData as IAnnuallySection)?.design1?.detailSection
                    ?.buttonLogoImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IAnnuallySection)?.design1?.detailSection
                              ?.buttonLogoImage
                          }
                        />
                      </div>
                    </>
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
                  name="design1.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design1.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>

              {/* button label English*/}
              {(cData as IAnnuallySection)?.design1?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design1.detailSection.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design1.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design1.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IAnnuallySection)?.design1?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design1.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IAnnuallySection)?.design1?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design1.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IAnnuallySection)?.design1?.detailSection
                        ?.buttonLabel?.hi || ''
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
