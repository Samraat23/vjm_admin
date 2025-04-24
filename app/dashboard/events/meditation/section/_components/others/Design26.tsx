'use client';
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import { FormItem, FormLabel } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import CustomTextEditor from '@/utils/CustomTextEditor';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';
import CustomDropdown from '@/utils/CustomDropdown';
import { Switch } from '@/components/ui/switch';
import { IMeditationSection } from '@/redux/slices/events/meditation/utils/sectionEventSlice';

export default function Design26({
  cData,
  handleInputChange
}: {
  cData: any;
  handleInputChange: any;
}) {
  console.log('The cData value in Design25 is:', cData);
  return (
    <>
      {/* Detail Section */}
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
            {/* section type  */}
            <CustomDropdown
              label="Section Type"
              name="design26.backgroundSection.sectionType"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IMeditationSection)?.design26?.backgroundSection
                  ?.sectionType
              }
              defaultValue={
                (cData as IMeditationSection)?.design26?.backgroundSection
                  ?.sectionType || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design26.backgroundSection.sectionType',
                    value: value.value
                  }
                })
              }
            />
            <CustomTextField
              name="design26.backgroundSection.color"
              label="Background Color"
              type="color"
              value={
                (cData as IMeditationSection)?.design26?.backgroundSection
                  ?.color || ''
              }
              onChange={handleInputChange}
            />
          </form>
        </CardContent>
      </Card>

      {/* FAQ Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>Heading Section</CardTitle>
          <Switch
            className="!m-0"
            checked={
              (cData as IMeditationSection)?.design26?.headerSection?.active
            }
            // onCheckedChange={handleToggle}
            onCheckedChange={(checked: any) =>
              handleInputChange({
                target: {
                  type: 'checkbox',
                  name: 'design26.headerSection.active',
                  checked
                }
              })
            }
            aria-label="Toggle Active Status"
          />
        </CardHeader>
        {(cData as IMeditationSection)?.design26?.headerSection?.active && (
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
                      name="design26.headerSection.title.en"
                      label="Title English"
                      value={
                        (cData as IMeditationSection)?.design26?.headerSection
                          ?.title?.en || ''
                      }
                      onChange={(value: any) =>
                        handleInputChange({
                          target: {
                            name: 'design26.headerSection.title.en',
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
                      name="design26.headerSection.title.hi"
                      label="Title Hindi"
                      value={
                        (cData as IMeditationSection)?.design26?.headerSection
                          ?.title?.hi || ''
                      }
                      onChange={(value) =>
                        handleInputChange({
                          target: {
                            name: 'design26.headerSection.title.hi',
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
    </>
  );
}
