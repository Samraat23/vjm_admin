// 'use client';
// import React, { useState } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import CustomTextField from '@/utils/CustomTextField';
// import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
// import { Switch } from '@/components/ui/switch';
// import { FormItem, FormLabel } from '@/components/ui/form';
// import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
// import CustomTextEditor from '@/utils/CustomTextEditor';
// import { FileUploader, FileViewCard } from '@/components/file-uploader';
// import CustomDropdown from '@/utils/CustomDropdown';
// import { Button } from '@/components/ui/button';
// import { Loader2, Plus, Trash2, X } from 'lucide-react';

// export default function Design17({
//   cData,
//   handleInputChange,
//   items,
//   setItems
// }: {
//   cData: any;
//   handleInputChange: any;
//   items: any;
//   setItems: any;
// }) {
//   const [design3BackgroundImage, setDesign3BackgroundImage] =
//     useState<File | null>(null);

//   const addItem = () => {
//     setItems([
//       ...items,
//       {
//         cardImage: null,
//         title: { en: '', hi: '' },
//         description: { en: '', hi: '' }
//       }
//     ]);
//   };

//   const removeItem = (index: number) => {
//     const updatedItems = [...items];
//     updatedItems.splice(index, 1);
//     setItems(updatedItems);
//   };
//   return (
//     <>
//       {/* Extra Details List Section */}
//       <Card className="mx-auto mb-16 w-full">
//         <CardHeader className="flex flex-row items-center justify-center gap-10">
//           <CardTitle>BASIC DETIAL SECTION</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form className="space-y-8">
//             <CustomTextField
//               name="name"
//               label="Design Name"
//               type="text"
//               value={(cData as IAnnuallySection)?.name || ''}
//               onChange={handleInputChange}
//             />
//             <CustomTextField
//               name="sequence"
//               label="Sequence"
//               type="number"
//               value={(cData as IAnnuallySection)?.sequence || ''}
//               onChange={handleInputChange}
//             />

//             <CustomTextField
//               name="scrollCSSId"
//               label="Scroll CSS ID"
//               value={(cData as IAnnuallySection)?.scrollCSSId}
//               type="text"
//               onChange={handleInputChange}
//             />
//           </form>
//         </CardContent>
//       </Card>
//       <Card className="mx-auto mb-16 w-full">
//         <CardHeader className="flex flex-row items-center justify-center gap-10">
//           <CardTitle>CARD SECTION</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form className="space-y-8">
//             {/* // Map through items for each logo entry */}
//             {items?.map((item: any, index: any) => (
//               <div
//                 key={index}
//                 className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
//               >
//                 {/* Remove Button - Now completely outside the tabs structure */}
//                 {items.length > 1 && (
//                   <Button
//                     type="button"
//                     variant="destructive"
//                     size="icon"
//                     onClick={() => removeItem(index)}
//                     className="absolute right-2 top-2 z-10"
//                   >
//                     <Trash2 className="h-4 w-4" />
//                   </Button>
//                 )}

//                 {/* Everything below is re-structured to ensure tabs don't affect the delete button */}
//                 <div className="mt-8">
//                   <Tabs defaultValue="english" className="w-full">
//                     {/* Tabs Header */}
//                     <TabsList className="mb-4 flex w-full space-x-2 p-0">
//                       <TabsTrigger
//                         value="english"
//                         className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
//                       >
//                         English
//                       </TabsTrigger>
//                       <TabsTrigger
//                         value="hindi"
//                         className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
//                       >
//                         Hindi
//                       </TabsTrigger>
//                     </TabsList>

//                     {/* English Inputs */}
//                     <TabsContent value="english">
//                       <div className="pb-4">
//                         <CustomTextField
//                           name=""
//                           label="Logo Title (English)"
//                           placeholder="Enter title in English"
//                           value={
//                             (cData as IAnnuallySection)?.design3?.cardSection
//                               ?.cardTitle?.en || ''
//                           }
//                           onChange={handleInputChange}
//                         />
//                       </div>
//                     </TabsContent>

//                     {/* Hindi Inputs */}
//                     <TabsContent value="hindi">
//                       <div className="pb-4">
//                         <CustomTextField
//                           name={`items[${index}].title.hi`}
//                           label="Logo Title (Hindi)"
//                           placeholder="Enter title in Hindi"
//                           value={item.title?.hi || ''}
//                           onChange={(e) =>
//                             handleItemChange(index, 'title.hi', e.target.value)
//                           }
//                         />
//                       </div>
//                     </TabsContent>
//                   </Tabs>
//                 </div>

//                 {/* File Upload for Logo Image */}
//                 <FormItem className="mt-4 space-y-3">
//                   <FormLabel>Logo Image</FormLabel>
//                   <FileUploader
//                     value={item.cardImage ? [item.cardImage] : []}
//                     onValueChange={(newFiles) => {
//                       const updatedItems = [...items];
//                       updatedItems[index] = {
//                         ...updatedItems[index],
//                         cardImage: newFiles[0] || null
//                       };
//                       setItems(updatedItems);
//                     }}
//                     accept={{ 'image/*': [] }}
//                     maxSize={1024 * 1024 * 2}
//                   />
//                   {typeof item.cardImage === 'string' && (
//                     <div className="max-h-48 space-y-4">
//                       <FileViewCard existingImageURL={item.cardImage} />
//                     </div>
//                   )}
//                 </FormItem>
//               </div>
//             ))}

//             {/* Add Button */}
//             <div className="flex justify-center">
//               <Button
//                 type="button"
//                 onClick={() => addItem()}
//                 variant="outline"
//                 className="flex items-center gap-2"
//               >
//                 <Plus className="h-4 w-4" />
//                 Add Logo Item
//               </Button>
//             </div>
//           </form>
//         </CardContent>
//       </Card>
//     </>
//   );
// }

'use client';
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CustomTextField from '@/utils/CustomTextField';
import CustomDropdown from '@/utils/CustomDropdown';
import { IAnnuallySection } from '@/redux/slices/events/annually/utils/sectionEventSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FormItem, FormLabel } from '@/components/ui/form';
import { FileUploader, FileViewCard } from '@/components/file-uploader';
import { Button } from '@/components/ui/button';
import { Plus, Trash2 } from 'lucide-react';

export default function Design17({
  cData,
  handleInputChange,
  items = [],
  setItems
}: {
  cData: any;
  handleInputChange: any;
  items?: any[];
  setItems?: (items: any[]) => void;
}) {
  // Default local state in case external state management isn't provided
  const [localItems, setLocalItems] = useState<any[]>([]);

  // Use either provided state management or local state
  const itemsToUse = Array.isArray(items) ? items : localItems;
  const updateItems = typeof setItems === 'function' ? setItems : setLocalItems;

  // Update items format to match the cardSection structure
  useEffect(() => {
    if (
      cData?.design17?.cardSection &&
      Array.isArray(cData.design17.cardSection) &&
      itemsToUse.length === 0 &&
      typeof updateItems === 'function'
    ) {
      updateItems(cData.design17.cardSection);
    }
  }, [cData, itemsToUse, updateItems]);

  const handleBasicDetailChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    if (typeof handleInputChange === 'function') {
      handleInputChange({
        target: {
          name: `design17.basicDetailSection.${name}`,
          value: value
        }
      });
    }
  };

  const handleLogoTitleChange = (
    index: number,
    language: 'en' | 'hi',
    value: string
  ) => {
    if (typeof updateItems !== 'function') return;

    const updatedItems = [...itemsToUse];
    if (!updatedItems[index].cardTitle) {
      updatedItems[index].cardTitle = { en: '', hi: '' };
    }
    updatedItems[index].cardTitle[language] = value;
    updateItems(updatedItems);
  };

  const addItem = () => {
    if (typeof updateItems !== 'function') return;

    updateItems([
      ...itemsToUse,
      {
        cardImage: null,
        cardTitle: { en: '', hi: '' }
      }
    ]);
  };

  const removeItem = (index: number) => {
    if (typeof updateItems !== 'function') return;

    const updatedItems = [...itemsToUse];
    updatedItems.splice(index, 1);
    updateItems(updatedItems);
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
              name="name"
              label="Design Name"
              type="text"
              value={cData?.design17?.basicDetailSection?.name || ''}
              onChange={handleBasicDetailChange}
            />
            <CustomTextField
              name="sequence"
              label="Sequence"
              type="number"
              value={cData?.design17?.basicDetailSection?.sequence || ''}
              onChange={handleBasicDetailChange}
            />
            <CustomTextField
              name="scrollCSSId"
              label="Scroll CSS ID"
              value={cData?.design17?.basicDetailSection?.scrollCSSId || ''}
              type="text"
              onChange={handleBasicDetailChange}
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
              name="design17.backgroundSection.value"
              label="Background Color"
              type="color"
              value={
                (cData as IAnnuallySection)?.design17?.backgroundSection
                  ?.value || ''
              }
              onChange={handleInputChange}
            />
            <CustomDropdown
              label="Section Type"
              name="design17.backgroundSection.sectiontype.name"
              required={true}
              placeholder="Select Section Type"
              value={
                (cData as IAnnuallySection)?.design17?.backgroundSection
                  ?.sectiontype?.name
              }
              defaultValue={
                (cData as IAnnuallySection)?.design17?.backgroundSection
                  ?.sectiontype?.name || ''
              }
              data={[
                { _id: 'full', name: 'Full' },
                { _id: 'container', name: 'Container' }
              ]}
              onChange={(value) =>
                handleInputChange({
                  target: {
                    name: 'design17.backgroundSection.sectiontype.name',
                    value: value.value
                  }
                })
              }
            />
          </form>
        </CardContent>
      </Card>

      {/* Logo Section */}
      <Card className="mx-auto mb-16 w-full">
        <CardHeader className="flex flex-row items-center justify-center gap-10">
          <CardTitle>LOGO SECTION</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-8">
            {/* Map through items for each logo entry */}
            {Array.isArray(itemsToUse) &&
              itemsToUse.map((item: any, index: number) => (
                <div
                  key={index}
                  className="relative mb-6 gap-5 rounded-md border p-4 shadow-sm"
                >
                  {/* Remove Button */}
                  {itemsToUse.length > 1 && (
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
                        <div className="pb-4">
                          <CustomTextField
                            name={`items[${index}].cardTitle.en`}
                            label="Logo Title (English)"
                            placeholder="Enter title in English"
                            value={item.cardTitle?.en || ''}
                            onChange={(e) =>
                              handleLogoTitleChange(index, 'en', e.target.value)
                            }
                          />
                        </div>
                      </TabsContent>

                      {/* Hindi Inputs */}
                      <TabsContent value="hindi">
                        <div className="pb-4">
                          <CustomTextField
                            name={`items[${index}].cardTitle.hi`}
                            label="Logo Title (Hindi)"
                            placeholder="Enter title in Hindi"
                            value={item.cardTitle?.hi || ''}
                            onChange={(e) =>
                              handleLogoTitleChange(index, 'hi', e.target.value)
                            }
                          />
                        </div>
                      </TabsContent>
                    </Tabs>
                  </div>

                  {/* File Upload for Logo Image - Fixed based on Design3 reference */}
                  <FormItem className="mt-4 space-y-3">
                    <FormLabel>CARD Image</FormLabel>
                    <FileUploader
                      value={item.cardImage ? [item.cardImage] : []}
                      onValueChange={(newFiles) => {
                        if (typeof updateItems !== 'function') return;

                        const updatedItems = [...itemsToUse];
                        updatedItems[index] = {
                          ...updatedItems[index],
                          cardImage: (newFiles as File[])[0] || null
                        };
                        updateItems(updatedItems);
                      }}
                      accept={{ 'image/*': [] }}
                      maxSize={1024 * 1024 * 2}
                    />
                    {typeof item.cardImage === 'string' && item.cardImage && (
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
                onClick={addItem}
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
