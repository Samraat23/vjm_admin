'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import {
  IAnnuallySection,
  updateAnnuallySectionData
} from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAppDispatch } from '@/redux/hooks';

type Design11PageProps = {
  cData: any;
  handleInputChange: any;
};

const Design13 = ({ cData, handleInputChange }: Design11PageProps) => {
  const dispatch = useAppDispatch();
  const [leftImage, setLeftImage] = useState<File | null>(null);
  const [rightImage, setRightImage] = useState<File | null>(null);
  const [design11BottomImage, setDesign11BottomImage] = useState<File | null>(
    null
  );

  const [design13BackgroundImage, setDesign13BackgroundImage] =
    useState<File | null>(null);

  const [design13LeftImage, setDesign13LeftImage] = useState<File | null>(null);
  const [design13RightImage, setDesign13RightImage] = useState<File | null>(
    null
  );

  const [buttonLogoImage, setButtonLogoImage] = useState<File | null>(null);

  const [videoLinkList, setVideoLinkList] = useState([{ videoLink: '' }]);

  // Add a new video link input
  const handleAddVideoLink = () => {
    const updatedList = [...videoLinkList, { videoLink: '' }];
    setVideoLinkList(updatedList);
    dispatch(
      updateAnnuallySectionData({ 'design11.multiVideoSection': updatedList })
    );
  };

  // Remove a video link input at a given index
  const handleRemoveVideoLink = (index: number) => {
    const updatedList = videoLinkList.filter((_, i) => i !== index);
    setVideoLinkList(updatedList);
    dispatch(
      updateAnnuallySectionData({ 'design11.multiVideoSection': updatedList })
    );
  };

  // Update a specific videoLink value safely
  const handleVideoLinkChange = (index: number, value: string) => {
    const updatedList = videoLinkList.map((item, i) =>
      i === index ? { ...item, videoLink: value } : item
    );
    setVideoLinkList(updatedList);
    dispatch(
      updateAnnuallySectionData({ 'design11.multiVideoSection': updatedList })
    );
  };

  console.log('The cData value is in Design 11:', cData);
  return (
    <>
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
      {/* background Image */}
      <Card className="mb-16">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Section Type"
              name="heading1.backgroundSection.sectionType.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.heading1?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IAnnuallySection)?.heading1?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'heading1.backgroundSection.sectionType.name',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design13BackgroundImage ? [design13BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign13BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design12?.backgroundSection?.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IAnnuallySection)?.design12?.backgroundSection
                  ?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design12
                            ?.backgroundSection?.backgroundImage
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
      {/* detail section        */}

      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomDropdown
            label="Detail Alignment"
            name="design13.detailSection.detailAlignment"
            required={true}
            placeholder="Select Alignment Type"
            value={
              (cData as IAnnuallySection)?.design13?.detailSection
                ?.detailAlignment
            }
            defaultValue={
              (cData as IAnnuallySection)?.design13?.detailSection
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
                  name: 'design13.detailSection.detailAlignment',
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
                  name="design13.detailSection.title.en"
                  label="Title English"
                  value={
                    (cData as IAnnuallySection)?.design13?.detailSection?.title
                      ?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design13.detailSection.title.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design13.detailSection.description.en"
                  label="Description English"
                  placeholder="Enter description in English"
                  value={
                    (cData as IAnnuallySection)?.design13?.detailSection
                      ?.description?.en || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design13.detailSection.description.en',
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
                  name="design13.detailSection.title.hi"
                  label="Title Hindi"
                  value={
                    (cData as IAnnuallySection)?.design13?.detailSection?.title
                      ?.hi || ''
                  }
                  onChange={(value) =>
                    handleInputChange({
                      target: {
                        name: 'design13.detailSection.title.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                <CustomTextEditor
                  name="design13.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description in Hindi"
                  value={
                    (cData as IAnnuallySection)?.design13?.detailSection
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
              name="design13.detailSection.appleLink"
              label="Apple Link"
              value={
                (cData as IAnnuallySection)?.design13?.detailSection
                  ?.appleLink || ''
              }
              type="text"
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design13.detailSection.googleLink"
              label="Google Link"
              value={
                (cData as IAnnuallySection)?.design13?.detailSection
                  ?.googleLink || ''
              }
              type="text"
              onChange={handleInputChange}
            />
          </div>

          <div className="mt-3 space-y-3">
            <FormLabel>Left Image</FormLabel>
            <FileUploader
              value={design13LeftImage ? [design13LeftImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign13LeftImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design13.detailSection.leftImage',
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
                      (cData as IAnnuallySection)?.design13?.detailSection
                        ?.leftImage
                    }
                  />
                </div>
              )}
            </>

            <FormLabel>Right Image</FormLabel>
            <FileUploader
              value={design13RightImage ? [design13RightImage] : []}
              onValueChange={(newFiles: any) => {
                setDesign13RightImage(newFiles[0] || null);
                handleInputChange({
                  target: {
                    name: 'design13.detailSection.rightImage',
                    type: 'file',
                    files: newFiles
                  }
                });
              }}
              accept={{ 'image/*': [] }}
              maxSize={1024 * 1024 * 2}
            />
            <>
              {typeof (cData as IAnnuallySection)?.design13?.detailSection
                ?.rightImage === 'string' && (
                <div className="max-h-48 space-y-4">
                  <FileViewCard
                    existingImageURL={
                      (cData as IAnnuallySection)?.design13?.detailSection
                        ?.rightImage
                    }
                  />
                </div>
              )}
            </>
          </div>
        </CardContent>
      </Card>

      <Card className="mb-4">
        <CardHeader className="flex flex-row items-center justify-center  gap-10">
          <CardTitle>BOTTOM SECTION</CardTitle>
        </CardHeader>
        <Tabs defaultValue="english" className="mx-8 my-8">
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
                name="design13.bottomSection.title.en"
                label="Title English"
                value={
                  (cData as IAnnuallySection)?.design13?.bottomSection?.title
                    ?.en || ''
                }
                onChange={(value: any) =>
                  handleInputChange({
                    target: {
                      name: 'design13.bottomSection.title.en',
                      value: value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design13.bottomSection.shortDescription.en"
                label="Short Description English"
                placeholder="Enter short description english"
                value={
                  (cData as IAnnuallySection)?.design13?.bottomSection
                    ?.shortDescription?.en || ''
                }
                onChange={(value: any) =>
                  handleInputChange({
                    target: {
                      name: 'design13.bottomSection.shortDescription.en',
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
                name="design13.bottomSection.title.hi"
                label="Title Hindi"
                value={
                  (cData as IAnnuallySection)?.design13?.bottomSection?.title
                    ?.hi || ''
                }
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design13.bottomSection.title.hi',
                      value: value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design13.bottomSection.shortDescription.hi"
                label="Short Description Hindi"
                placeholder="Enter Short description hindi"
                value={
                  (cData as IAnnuallySection)?.design13?.bottomSection
                    ?.shortDescription?.hi || ''
                }
                onChange={(value: any) =>
                  handleInputChange({
                    target: {
                      name: 'design13.bottomSection.shortDescription.hi',
                      value: value,
                      type: 'text'
                    }
                  })
                }
              />
            </div>
          </TabsContent>
        </Tabs>
      </Card>
    </>
  );
};

export default Design13;
