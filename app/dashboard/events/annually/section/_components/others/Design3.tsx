'use client';
import React, { useState, useEffect } from 'react';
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
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';

export default function Design3({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();
  const [design3BackgroundImage, setDesign3BackgroundImage] =
    useState<File | null>(null);
  const [logoSectionList, setLogoSectionList] = useState([
    { logoImage: '', logoTitle: { en: '', hi: '' } }
  ]);

  useEffect(() => {
    if (cData?.design3?.logoSection) {
      setLogoSectionList(cData.design3.logoSection);
    }
  }, [cData?.design3?.logoSection]);

  const handleAddLogoSection = () => {
    const updatedList = [
      ...logoSectionList,
      { logoImage: '', logoTitle: { en: '', hi: '' } }
    ];
    setLogoSectionList(updatedList);
    dispatch(updateAnnuallySectionData({ 'design3.logoSection': updatedList }));
  };

  const handleRemoveLogoSectionData = (index: number) => {
    const updatedList = logoSectionList.filter((_, i) => i !== index);
    setLogoSectionList(updatedList);
    dispatch(updateAnnuallySectionData({ 'design3.logoSection': updatedList }));
  };

  // const handleLogoSectionChange = (
  //   index: number,
  //   field: string,
  //   value: any
  // ) => {
  //   const updatedList = logoSectionList.map((item, i) => {
  //     if (i !== index) return item;
  //     const updatedItem = {
  //       ...item,
  //       logoTitle: { ...item.logoTitle } // clone to avoid mutating original
  //     };

  //     if (field === 'logoTitle.en') {
  //       updatedItem.logoTitle.en = value as string;
  //     } else if (field === 'logoTitle.hi') {
  //       updatedItem.logoTitle.hi = value as string;
  //     } else if (field === 'logoImage') {
  //       updatedItem.logoImage = value as string;
  //     }

  //     return updatedItem;
  //     // Deep clone to avoid modifying frozen state
  //     // const newItem = JSON.parse(JSON.stringify(item));

  //     // if (field === 'logoImage') {
  //     //   newItem.logoImage = value;
  //     // } else if (field === 'logoTitle.en') {
  //     //   newItem.logoTitle.en = value;
  //     // } else if (field === 'logoTitle.hi') {
  //     //   newItem.logoTitle.hi = value;
  //     // }

  //     // return newItem;
  //   });
  //   console.log('upadted list data is...', updatedList);
  //   setLogoSectionList(updatedList);
  //   dispatch(updateAnnuallySectionData({ 'design3.logoSection': updatedList }));
  // };

  const handleLogoSectionChange = (index: number, path: string, value: any) => {
    const updatedList = [...logoSectionList];
    const keys = path.split('.');

    // Deeply set nested value (e.g., logoTitle.en)
    if (keys.length === 2) {
      updatedList[index] = {
        ...updatedList[index],
        [keys[0]]: {
          ...(updatedList[index] as Record<string, any>)[keys[0]],
          [keys[1]]: value
        }
      };
    } else {
      updatedList[index] = {
        ...updatedList[index],
        [path]: value
      };
    }

    setLogoSectionList(updatedList);
    dispatch(updateAnnuallySectionData({ 'design3.logoSection': updatedList }));
  };

  return (
    <>
      {/* BASIC SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BASIC DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            <CustomTextField
              name="name"
              label="Design Name"
              type="text"
              value={cData?.name || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={cData?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              type="text"
              value={cData?.scrollCSSId || ''}
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* BACKGROUND SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>BACKGROUND SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Section Type  */}
            <CustomDropdown
              label="Section Type"
              name="design3.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design3?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design3?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design3.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={design3BackgroundImage ? [design3BackgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setDesign3BackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design3.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />{' '}
              <>
                {typeof (cData as IAnnuallySection)?.design3?.backgroundSection
                  ?.backgroundImage === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design3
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

      {/* DETAIL SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomDropdown
            label="Title Alignment"
            name="design3.detailSection.titleAlignment"
            required
            placeholder="Select Title Alignment"
            value={cData?.design3?.detailSection?.titleAlignment}
            data={[
              { _id: 'left', name: 'Left' },
              { _id: 'right', name: 'Right' }
            ]}
            onChange={(value) =>
              handleInputChange({
                target: {
                  name: 'design3.detailSection.titleAlignment',
                  value: value.value
                }
              })
            }
          />
          <Tabs defaultValue="english" className="mt-4 w-full">
            <TabsList className="flex w-full space-x-2 p-0">
              <TabsTrigger value="english" className="flex-1">
                English
              </TabsTrigger>
              <TabsTrigger value="hindi" className="flex-1">
                Hindi
              </TabsTrigger>
            </TabsList>

            <TabsContent value="english">
              <CustomTextEditor
                name="design3.detailSection.title.en"
                label="Title English"
                value={cData?.design3?.detailSection?.title?.en || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.title.en',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design3.detailSection.description.en"
                label="Description English"
                value={cData?.design3?.detailSection?.description?.en || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.description.en',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
            </TabsContent>

            <TabsContent value="hindi">
              <CustomTextEditor
                name="design3.detailSection.title.hi"
                label="Title Hindi"
                value={cData?.design3?.detailSection?.title?.hi || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.title.hi',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
              <CustomTextEditor
                name="design3.detailSection.description.hi"
                label="Description Hindi"
                value={cData?.design3?.detailSection?.description?.hi || ''}
                onChange={(value) =>
                  handleInputChange({
                    target: {
                      name: 'design3.detailSection.description.hi',
                      value,
                      type: 'text'
                    }
                  })
                }
              />
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* LOGO SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>LOGO SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          {logoSectionList.map((item, index) => (
            <div
              key={index}
              className="relative mb-6 rounded-md border p-4 shadow-sm"
            >
              {logoSectionList.length > 1 && (
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  onClick={() => handleRemoveLogoSectionData(index)}
                  className="absolute right-2 top-2 z-10"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}

              <Tabs defaultValue="english" className="mt-6 w-full">
                <TabsList className="mb-4 flex w-full space-x-2 p-0">
                  <TabsTrigger value="english" className="flex-1">
                    English
                  </TabsTrigger>
                  <TabsTrigger value="hindi" className="flex-1">
                    Hindi
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="english">
                  <CustomTextField
                    name={`items[${index}].logoTitle.en`}
                    label="Logo Title (English)"
                    value={item.logoTitle?.en || ''}
                    onChange={(e) =>
                      handleLogoSectionChange(
                        index,
                        'logoTitle.en',
                        e.target.value
                      )
                    }
                  />
                </TabsContent>

                <TabsContent value="hindi">
                  <CustomTextField
                    name={`items[${index}].logoTitle.hi`}
                    label="Logo Title (Hindi)"
                    value={item.logoTitle?.hi || ''}
                    onChange={(e) =>
                      handleLogoSectionChange(
                        index,
                        'logoTitle.hi',
                        e.target.value
                      )
                    }
                  />
                </TabsContent>
              </Tabs>

              <FormItem className="mt-4 space-y-3">
                <FormLabel>Logo Image</FormLabel>
                {typeof item.logoImage !== 'string' && (
                  <FileUploader
                    value={item.logoImage ? [item.logoImage] : []}
                    onValueChange={(newFiles) =>
                      handleLogoSectionChange(
                        index,
                        'logoImage',
                        (newFiles as File[])[0] || null
                      )
                    }
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                )}
                {typeof item.logoImage === 'string' && (
                  <FileViewCard existingImageURL={item.logoImage} />
                )}
              </FormItem>
            </div>
          ))}

          <div className="flex justify-center">
            <Button
              type="button"
              onClick={handleAddLogoSection}
              variant="outline"
              className="flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Logo Item
            </Button>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
