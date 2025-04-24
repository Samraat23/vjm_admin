'use client';
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';

import { Switch } from '@/components/ui/switch';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAppDispatch } from '@/redux/hooks';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';

type Design11PageProps = {
  cData: any;
  handleInputChange: any;
};

const Design11 = ({ cData, handleInputChange }: Design11PageProps) => {
  const dispatch = useAppDispatch();
  const [leftImage, setLeftImage] = useState<File | null>(null);
  const [rightImage, setRightImage] = useState<File | null>(null);
  const [design11BottomImage, setDesign11BottomImage] = useState<File | null>(
    null
  );

  const [buttonLogoImage, setButtonLogoImage] = useState<File | null>(null);

  type videoList = {
    videoLink?: string;
  };
  const [videoLinkList, setVideoLinkList] = useState<videoList[]>([
    { videoLink: '' }
  ]);

  const hasInitialized = React.useRef(false);

  console.log('The hasInitialized value is:', hasInitialized);

  React.useEffect(() => {
    if (!cData?.design11) return;
    if (hasInitialized.current) return;

    const videoLinkList = cData?.design11?.multiVideoSection;

    if (!Array.isArray(videoLinkList) || videoLinkList?.length === 0) {
      const defaultItem: videoList = {
        videoLink: ''
      };

      setVideoLinkList([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design11.multiVideoSection': [defaultItem]
        })
      );
    } else {
      const normalizedItems = videoLinkList?.map((item: any) => ({
        videoLink: item?.videoLink ?? ''
      }));

      setVideoLinkList(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design11]);

  // React.useEffect(() => {
  //   if (cData?.design11 && cData?.design11?.multiVideoSection) {
  //     setVideoLinkList(cData?.design11?.multiVideoSection);
  //   }
  // }, [(cData as IMeditationSection)?.design11]);

  // Add a new video link input
  const handleAddVideoLink = () => {
    const updatedList = [...videoLinkList, { videoLink: '' }];
    setVideoLinkList(updatedList);
    dispatch(
      updateMeditationSectionData({ 'design11.multiVideoSection': updatedList })
    );
  };

  // Remove a video link input at a given index
  const handleRemoveVideoLink = (index: number) => {
    const updatedList = videoLinkList.filter((_, i) => i !== index);
    setVideoLinkList(updatedList);
    dispatch(
      updateMeditationSectionData({ 'design11.multiVideoSection': updatedList })
    );
  };

  // Update a specific videoLink value safely
  const handleVideoLinkChange = (index: number, value: string) => {
    const updatedList = videoLinkList.map((item, i) =>
      i === index ? { ...item, videoLink: value } : item
    );
    setVideoLinkList(updatedList);
    dispatch(
      updateMeditationSectionData({ 'design11.multiVideoSection': updatedList })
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
              name="design11.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design11?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design11?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design11.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design11.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design11?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* Quotes Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>QUOTES SECTION</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IMeditationSection)?.design11?.quoteSection?.active
            }
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design11.quoteSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
        </CardHeader>
        {(cData as IMeditationSection)?.design11?.quoteSection?.active && (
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
                      name="design11.quoteSection.quote.en"
                      label="Quotes English"
                      value={
                        (cData as IMeditationSection)?.design11?.quoteSection
                          ?.quote?.en || ''
                      }
                      onChange={(value: any) =>
                        handleInputChange({
                          target: {
                            name: 'design11.quoteSection.quote.en',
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
                      name="design11.quoteSection.quote.hi"
                      label="Quotes Hindi"
                      value={
                        (cData as IMeditationSection)?.design11?.quoteSection
                          ?.quote?.hi || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'design11.quoteSection.quote.hi',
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
        )}
      </Card>

      {/* Heading Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>HEADING SECTION</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IMeditationSection)?.design11?.headerSection?.active
            }
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design11.headerSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
        </CardHeader>
        {(cData as IMeditationSection)?.design11?.headerSection?.active && (
          <CardContent>
            <form className="space-y-8">
              <FormItem className="space-y-3">
                <FormLabel>Left Heading Image</FormLabel>
                <FileUploader
                  value={leftImage ? [leftImage] : []}
                  onValueChange={(newFiles: any) => {
                    setLeftImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design11.headerSection.leftImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                <>
                  {typeof (cData as IMeditationSection)?.design11?.headerSection
                    ?.leftImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IMeditationSection)?.design11
                              ?.headerSection?.leftImage
                          }
                        />
                      </div>
                    </>
                  )}
                </>
                <FormLabel className="pt-4">Right Heading Image</FormLabel>
                <FileUploader
                  value={rightImage ? [rightImage] : []}
                  onValueChange={(newFiles: any) => {
                    setRightImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design11.headerSection.rightImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                <>
                  {typeof (cData as IMeditationSection)?.design11?.headerSection
                    ?.rightImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IMeditationSection)?.design11
                              ?.headerSection?.rightImage
                          }
                        />
                      </div>
                    </>
                  )}
                </>
                <FormLabel className="pt-4">Bottom Heading Image</FormLabel>
                <FileUploader
                  value={design11BottomImage ? [design11BottomImage] : []}
                  onValueChange={(newFiles: any) => {
                    setDesign11BottomImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design11.headerSection.bottomImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />
                <>
                  {typeof (cData as IMeditationSection)?.design11?.headerSection
                    ?.bottomImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IMeditationSection)?.design11
                              ?.headerSection?.bottomImage
                          }
                        />
                      </div>
                    </>
                  )}
                </>
              </FormItem>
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
                      name="design11.headerSection.title.en"
                      label="Title English"
                      value={
                        (cData as IMeditationSection)?.design11?.headerSection
                          ?.title?.en || ''
                      }
                      onChange={(value: any) =>
                        handleInputChange({
                          target: {
                            name: 'design11.headerSection.title.en',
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
                      name="design11.headerSection.title.hi"
                      label="Title Hindi"
                      value={
                        (cData as IMeditationSection)?.design11?.headerSection
                          ?.title?.hi || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'design11.headerSection.title.hi',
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
        )}
      </Card>

      {/* Detail 11  Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>

        <CardContent>
          <div className="itmes-center mt-5 flex gap-10">
            <FormLabel className="mb-5 text-sm font-normal">
              Display Button
            </FormLabel>
            <Switch
              className="!m-0"
              checked={
                (cData as IMeditationSection)?.design11?.detailSection
                  ?.buttonActive
              }
              // onCheckedChange={handleToggle}
              onCheckedChange={(checked: any) =>
                handleInputChange({
                  target: {
                    type: 'checkbox',
                    name: 'design11.detailSection.buttonActive',
                    checked
                  }
                })
              }
              aria-label="Toggle Active Status"
            />
          </div>
          {(cData as IMeditationSection)?.design11?.detailSection
            ?.buttonActive && (
            <>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Button Link */}
                <CustomTextField
                  name="design11.detailSection.buttonLink"
                  label="Button Link"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.buttonLink || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Alignment */}
                <CustomDropdown
                  label="Button Alignment"
                  name="design11.detailSection.buttonAlignment"
                  required={true}
                  placeholder="Select Button Alignment Type"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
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
                        name: 'design11.detailSection.buttonAlignment',
                        value: value.value
                      }
                    })
                  }
                />
                {/* Button Label Color */}
                <CustomTextField
                  name="design11.detailSection.buttonLabelColor"
                  label="Button Label Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.buttonLabelColor || ''
                  }
                  onChange={handleInputChange}
                />

                {/* Button Background Color */}
                <CustomTextField
                  name="design11.detailSection.buttonBgColor"
                  label="Button Background Color"
                  type="color"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.buttonBgColor || ''
                  }
                  onChange={handleInputChange}
                />
              </div>

              <FormItem className="space-y-3">
                <FormLabel>Button Logo Image</FormLabel>
                <FileUploader
                  value={buttonLogoImage ? [buttonLogoImage] : []}
                  onValueChange={(newFiles: any) => {
                    setButtonLogoImage(newFiles[0] || null);
                    handleInputChange({
                      target: {
                        name: 'design11.detailSection.buttonLogoImage',
                        type: 'file',
                        files: newFiles
                      }
                    });
                  }}
                  accept={{ 'image/*': [] }}
                  maxSize={1024 * 1024 * 2}
                />{' '}
                <>
                  {typeof (cData as IMeditationSection)?.design11?.detailSection
                    ?.buttonLogoImage === 'string' && (
                    <>
                      <div className="max-h-48 space-y-4">
                        <FileViewCard
                          existingImageURL={
                            (cData as IMeditationSection)?.design11
                              ?.detailSection?.buttonLogoImage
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
                  name="design11.detailSection.description.en"
                  // control={form.control}
                  label="Description English"
                  placeholder="Enter description english"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.description?.en
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design11.detailSection.description.en',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
              </div>

              {/* button label English*/}
              {(cData as IMeditationSection)?.design11?.detailSection
                ?.buttonActive && (
                <CustomTextField
                  name="design11.detailSection.buttonLabel.en"
                  label="Button Label English"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.buttonLabel?.en || ''
                  }
                  onChange={handleInputChange}
                />
              )}
            </TabsContent>

            <TabsContent value="hindi">
              <div className="space-y-3">
                <CustomTextEditor
                  name="design11.detailSection.description.hi"
                  label="Description Hindi"
                  placeholder="Enter description hindi"
                  value={
                    (cData as IMeditationSection)?.design11?.detailSection
                      ?.description?.hi || ''
                  }
                  onChange={(value: any) =>
                    handleInputChange({
                      target: {
                        name: 'design11.detailSection.description.hi',
                        value: value,
                        type: 'text'
                      }
                    })
                  }
                />
                {(cData as IMeditationSection)?.design11?.detailSection
                  ?.buttonActive && (
                  <CustomTextField
                    name="design11.detailSection.buttonLabel.hi"
                    label="Button Label Hindi"
                    value={
                      (cData as IMeditationSection)?.design11?.detailSection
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

      {/*  Mutliple Video Section Link */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>MULTIPLE VIDEO SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <label className="font-medium">Video Links</label>
          {videoLinkList.map((item, index) => (
            <div key={index} className="flex items-center gap-2 ">
              <Input
                type="text"
                placeholder="Enter video link"
                value={item.videoLink}
                onChange={(e) => handleVideoLinkChange(index, e.target.value)}
                className="my-2 flex-1"
              />
              <Button
                type="button"
                onClick={handleAddVideoLink}
                className="bg-green-600 px-3 text-white hover:bg-green-700"
              >
                +
              </Button>
              {videoLinkList.length > 1 && (
                <Button
                  type="button"
                  onClick={() => handleRemoveVideoLink(index)}
                  className="bg-red-500 px-3 text-white hover:bg-red-600"
                >
                  -
                </Button>
              )}
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
};

export default Design11;
