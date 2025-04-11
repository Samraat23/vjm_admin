'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';

export default function Faq1({
  cData,
  handleInputChange,
  items,
  setItems
}: {
  cData: any;
  handleInputChange: any;
  items: any[];
  setItems: any;
}) {
  // Function to add a new FAQ item
  const addItem = () => {
    setItems([
      ...items,
      {
        faqQuestion: { en: '', hi: '' },
        faqAnswer: { en: '', hi: '' }
      }
    ]);
  };

  // Function to remove an FAQ item
  const removeItem = (index: number) => {
    const updatedItems = [...items];
    updatedItems.splice(index, 1);
    setItems(updatedItems);
  };

  // Function to handle item changes
  const handleItemChange = (index: number, field: string, value: string) => {
    const updatedItems = [...items];

    // Split the field path (e.g., 'faqQuestion.en' becomes ['faqQuestion', 'en'])
    const fieldPath = field.split('.');

    // Create a deep copy of the item
    const item = { ...updatedItems[index] };

    // Navigate to the appropriate nested property
    let current = item;
    for (let i = 0; i < fieldPath.length - 1; i++) {
      if (!current[fieldPath[i]]) {
        current[fieldPath[i]] = {};
      }
      current = current[fieldPath[i]];
    }

    // Set the value at the final path
    current[fieldPath[fieldPath.length - 1]] = value;

    updatedItems[index] = item;
    setItems(updatedItems);
  };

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
              name="faq1.backgroundSection.name"
              label="Name"
              value={(cData as IAnnuallySection)?.faq1?.backgroundSection?.name}
              type="text"
              onChange={handleInputChange}
            />

            <CustomTextField
              name="faq1.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.faq1?.backgroundSection?.value ||
                ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="faq1.backgroundSection.sequence"
              label="Sequence"
              type="number"
              value={
                (cData as IAnnuallySection)?.faq1?.backgroundSection
                  ?.sequence || ''
              }
              onChange={handleInputChange}
            />

            <CustomTextField
              name="faq1.backgroundSection.scrollCSSId"
              label="Scroll CSS ID"
              value={
                (cData as IAnnuallySection)?.faq1?.backgroundSection
                  ?.scrollCSSId
              }
              type="text"
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>FAQ SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Map through items for each FAQ entry */}
            {items?.map((item: any, index: any) => (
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

                    {/* English Inputs */}
                    <TabsContent value="english">
                      <div className="space-y-4">
                        <CustomTextField
                          name={`faq1.faqSection[${index}].faqQuestion.en`}
                          label="Question (English)"
                          placeholder="Enter question in English"
                          value={item.faqQuestion?.en || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'faqQuestion.en',
                              e.target.value
                            )
                          }
                        />

                        <FormItem className="space-y-2">
                          <FormLabel>Answer (English)</FormLabel>
                          <CustomTextEditor
                            name={`faq1.faqSection[${index}].faqAnswer.en`}
                            value={item.faqAnswer?.en || ''}
                            onChange={(value) =>
                              handleItemChange(index, 'faqAnswer.en', value)
                            }
                          />
                        </FormItem>
                      </div>
                    </TabsContent>

                    {/* Hindi Inputs */}
                    <TabsContent value="hindi">
                      <div className="space-y-4">
                        <CustomTextField
                          name={`faq1.faqSection[${index}].faqQuestion.hi`}
                          label="Question (Hindi)"
                          placeholder="Enter question in Hindi"
                          value={item.faqQuestion?.hi || ''}
                          onChange={(e) =>
                            handleItemChange(
                              index,
                              'faqQuestion.hi',
                              e.target.value
                            )
                          }
                        />

                        <FormItem className="space-y-2">
                          <FormLabel>Answer (Hindi)</FormLabel>
                          <CustomTextEditor
                            name={`faq1.faqSection[${index}].faqAnswer.hi`}
                            value={item.faqAnswer?.hi || ''}
                            onChange={(value) =>
                              handleItemChange(index, 'faqAnswer.hi', value)
                            }
                          />
                        </FormItem>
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
                Add FAQ Item
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </>
  );
}
