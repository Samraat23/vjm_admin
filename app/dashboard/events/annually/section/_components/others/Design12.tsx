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

const Design12 = ({ cData, handleInputChange }: Design11PageProps) => {
  const dispatch = useAppDispatch();
  const [leftImage, setLeftImage] = useState<File | null>(null);
  const [rightImage, setRightImage] = useState<File | null>(null);
  const [design11BottomImage, setDesign11BottomImage] = useState<File | null>(
    null
  );

  const [design12BackgroundImage, setDesign12BackgroundImage] =
    useState<File | null>(null);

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
      {/* Background Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomDropdown
              label="Section Type"
              name="heading1.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.heading1?.backgroundSection
                  ?.sectiontype?.name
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
                    name: 'heading1.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />

            <CustomTextField
              name="design12.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design12?.backgroundSection
                  ?.color || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design12BackgroundImage ? [design12BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign12BackgroundImage(newFiles[0] || null);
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

      {/*Video Section Link */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>VIDEO SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <FormItem className="space-y-3">
              <CustomTextField
                name="design12.videoSection.videoLink"
                label=" Video Url"
                type="text"
                value={
                  (cData as IAnnuallySection)?.design12?.videoSection
                    ?.videoLink || ''
                }
                onChange={handleInputChange}
              />
            </FormItem>
          </form>
        </CardContent>
      </Card>
    </>
  );
};

export default Design12;
