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
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Trash2, X } from 'lucide-react';

export default function Design19({
  cData,
  handleInputChange,
  items,
  setItems
}: {
  cData: any;
  handleInputChange: any;
  items: any;
  setItems: any;
}) {
  const [design3BackgroundImage, setDesign3BackgroundImage] =
    useState<File | null>(null);
  const [backgroundImage, setBackgroundImage] = useState<File | null>(null);

  const addItem = () => {
    setItems([
      ...items,
      {
        cardImage: null,
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      }
    ]);
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };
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
              name="design22.basicDetailSection.name"
              label="Design Name"
              type="text"
              value={cData?.design19?.basicDetailSection?.name || ''}
              onChange={handleInputChange}
            />

            <CustomTextField
              name="design22.basicDetailSection.sequence"
              label="Sequence"
              type="number"
              value={cData?.design19?.basicDetailSection?.sequence || ''}
              onChange={handleInputChange}
            />
            <CustomTextField
              name="design22.basicDetailSection.scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design19?.basicDetailSection?.scrollCSSId || ''}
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
            <FormItem className="space-y-3">
              <FormLabel>Background Image</FormLabel>
              <FileUploader
                value={backgroundImage ? [backgroundImage] : []}
                onValueChange={(newFiles: any) => {
                  setBackgroundImage(newFiles[0] || null);
                  handleInputChange({
                    target: {
                      name: 'design19.backgroundSection.backgroundImage',
                      type: 'file',
                      files: newFiles
                    }
                  });
                }}
                accept={{ 'image/*': [] }}
                maxSize={1024 * 1024 * 2}
              />
              <>
                {typeof (cData as IAnnuallySection)?.design19?.backgroundSection
                  ?.value === 'string' && (
                  <>
                    <div className="max-h-48 space-y-4">
                      <FileViewCard
                        existingImageURL={
                          (cData as IAnnuallySection)?.design19
                            ?.backgroundSection?.value
                        }
                      />
                    </div>
                  </>
                )}
              </>
            </FormItem>
            <CustomTextField
              name="design19.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design19?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design19.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design19?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design19?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design19.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>
      {/* Extra Details List Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>CARD SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* // Map through items for each logo entry */}
            {items?.map((item: any, index: any) => (
              <div
                key={index}
                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
              >
                {/* Remove Button - Now completely outside the tabs structure */}
                {items.length > 1 && (
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => removeItem(index)}
                    className="absolute right-2 top-2 z-10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                )}

                {/* File Upload for Logo Image */}
                <FormItem className="mt-4 space-y-3">
                  <FormLabel>Card Image</FormLabel>
                  <FileUploader
                    value={item.cardImage ? [item.cardImage] : []}
                    onValueChange={(newFiles) => {
                      const updatedItems = [...items];
                      updatedItems[index] = {
                        ...updatedItems[index],
                        cardImage: (newFiles as File[])[0] || null
                      };
                      setItems(updatedItems);
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />
                  {typeof item.cardImage === 'string' && (
                    <div className="max-h-48 space-y-4">
                      <FileViewCard existingImageURL={item.cardImage} />
                    </div>
                  )}
                </FormItem>
              </div>
            ))}

            {/* Add Button */}
            <div className="flex justify-center">
              <Button
                type="button"
                onClick={() => addItem()}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Logo Item
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
