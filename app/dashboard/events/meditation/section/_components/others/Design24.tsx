'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomDropdown from '@/utils/CustomDropdown';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import { useDispatch } from 'react-redux';
import {
  IMeditationSection,
  updateMeditationSectionData
} from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design24({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  const dispatch = useDispatch();

  type ItemType = {
    title: { en: string; hi: string };
    description: { en: string; hi: string };
  };

  const [items, setItems] = useState<ItemType[]>([
    {
      title: { en: '', hi: '' },
      description: { en: '', hi: '' }
    }
  ]);

  const hasInitialized = React.useRef(false);

  useEffect(() => {
    if (!cData?.design24) return;
    if (hasInitialized.current) return;

    const cardSection = cData?.design24?.detailSection?.cardSection;

    if (!Array.isArray(cardSection) || cardSection.length === 0) {
      const defaultItem: ItemType = {
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      };

      setItems([defaultItem]);
      dispatch(
        updateMeditationSectionData({
          'design24.detailSection.cardSection': [defaultItem]
        })
      );
    } else {
      const normalizedItems = cardSection?.map((item: any) => ({
        title: {
          en: item.title?.en ?? '',
          hi: item.title?.hi ?? ''
        },
        description: {
          en: item.description?.en ?? '',
          hi: item.description?.hi ?? ''
        }
      }));

      setItems(normalizedItems);
    }

    hasInitialized.current = true;
  }, [cData?.design24]);

  const addItem = () => {
    const newItems = [
      ...items,
      {
        title: { en: '', hi: '' },
        description: { en: '', hi: '' }
      }
    ];
    setItems(newItems);
    dispatch(
      updateMeditationSectionData({
        'design24.detailSection.cardSection': newItems
      })
    );
  };

  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);

    // Ensure at least one item remains
    const finalItems =
      updatedItems.length > 0
        ? updatedItems
        : [{ title: { en: '', hi: '' }, description: { en: '', hi: '' } }];

    setItems(finalItems);
    dispatch(
      updateMeditationSectionData({
        'design24.detailSection.cardSection': finalItems
      })
    );
  };

  const handleItemChange = (index: number, field: string, value: string) => {
    const updatedItems = [...items];

    if (field.includes('.')) {
      const [mainField, subField] = field.split('.');
      updatedItems[index] = {
        ...updatedItems[index],
        [mainField]: {
          ...(updatedItems[index][mainField as keyof ItemType] as any),
          [subField]: value
        }
      };
    } else {
      updatedItems[index] = {
        ...updatedItems[index],
        [field]: value
      };
    }

    setItems(updatedItems);
    dispatch(
      updateMeditationSectionData({
        'design24.detailSection.cardSection': updatedItems
      })
    );
  };

  console.log('🧩 Items:', items);
  console.log('📦 cData:', cData);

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
              name="design24.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design24?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design24?.backgroundSection
                  ?.sectionType || 'full'
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design24.backgroundSection.sectionType',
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
                    name="design24.headerSection.title.en"
                    label="Header Section Title English"
                    value={
                      (cData as IMeditationSection)?.design24?.headerSection
                        ?.title?.en || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design24.headerSection.title.en',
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
                    name="design24.header.title.hi"
                    label="Header Section Title Hindi"
                    value={
                      (cData as IMeditationSection)?.design24?.headerSection
                        ?.title?.hi || ''
                    }
                    onChange={(value: any) =>
                      handleInputChange({
                        target: {
                          name: 'design24.headerSection.title.hi',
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

      {/* DETAIL SECTION */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>DETAIL SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <CustomTextField
            name="design24.detailSection.mapLink"
            label="Map Link"
            type="text"
            value={
              (cData as IMeditationSection)?.design24?.detailSection?.mapLink ||
              ''
            }
            onChange={handleInputChange}
          />
          <form className="my-4 space-y-8">
            {/* Map through items for each card entry */}
            {items?.map((item: any, index: number) => (
              <div
                key={index}
                className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
              >
                {/* Remove Button */}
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
                <div className="mt-8">
                  <Tabs defaultValue="english" className="w-full">
                    {/* Tabs Header */}
                    <TabsList className="mb-4 flex w-full space-x-2 p-0">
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

                    {/* English Inputs - FIXED */}
                    <TabsContent value="english">
                      <div className="pb-4">
                        <CustomTextEditor
                          name={`item.title.en.${index}`}
                          label="Card Title (English)"
                          placeholder="Enter title in English"
                          value={item.title?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'title.en', value)
                          }
                        />
                        <CustomTextEditor
                          name={`item.description.en.${index}`}
                          label="Card Detail (English)"
                          placeholder="Enter detail in English"
                          value={item.description?.en || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'description.en', value)
                          }
                        />
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs - FIXED */}
                    <TabsContent value="hindi">
                      <div className="pb-4">
                        <CustomTextEditor
                          name={`item.title.hi.${index}`}
                          label="Card Title (Hindi)"
                          placeholder="Enter title in Hindi"
                          value={item.title?.hi || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'title.hi', value)
                          }
                        />
                        <CustomTextEditor
                          name={`item.description.hi.${index}`}
                          label="Card Detail (Hindi)"
                          placeholder="Enter detail in Hindi"
                          value={item.description?.hi || ''}
                          onChange={(value) =>
                            handleItemChange(index, 'description.hi', value)
                          }
                        />
                      </div>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>
            ))}

            {/* Add Button */}
            <div className="flex justify-center">
              <Button
                type="button"
                onClick={addItem}
                variant="outline"
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Add Card
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
