// "use client"
// import { useState } from "react"
// import PageContainer from "@/components/layout/page-container"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import design1 from "../overview/utils/sec1.png"
// import design2 from "../overview/utils/sec2.png"
// import design3 from "../overview/utils/sec3.png"
// import { useAppDispatch, useAppSelector } from "@/redux/hooks"
// import { useSearchParams } from "next/navigation"
// import React, { useEffect } from "react"
// import { useForm } from "react-hook-form"
// import { toast } from "sonner"
// import {
//     addEditMonthlyEvnetConfig,
//     fetchMonthlyEventConfig,
//     type IMonthlyConfig,
//     updateMonthlyConfigData,
// } from "@/redux/slices/events/monthly/monthlyConfigSlice"
// import { fetchSingleMonthlyEventList } from "@/redux/slices/events/monthly/monthyEventSlice"
// import { Loader2 } from "lucide-react"
// import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
// import { Dialog, DialogContent, DialogClose } from "@/components/ui/dialog"
// import CustomTextEditor from "@/utils/CustomTextEditor"
// import CustomTextField from "@/utils/CustomTextField"
// import { Tabs, TabsContent } from "@radix-ui/react-tabs"
// import { TabsList, TabsTrigger } from "@/components/ui/tabs"
// import { FormItem, FormLabel } from "@/components/ui/form"
// import { FileUploader, FileViewCard } from "@/components/file-uploader"

// const Page = () => {
//     const dispatch = useAppDispatch()
//     const searchParams = useSearchParams()

//     const eventId = searchParams.get("eventId")

//     console.log("The Event Id Value is:", eventId)
//     const {
//         monthlyEventConfigState: { loading, addEditLoading, data: cData = [] },
//     } = useAppSelector((state) => state.monthlyEventConfig)

//     const {
//         singleMonthlyEventState: { data },
//     } = useAppSelector((state) => state.monthlyEvents)
//     const [overviewBackgroundImage, setOverviewBackgroundImage] = React.useState<File | null>(null)
//     const [faqBottomImage, setFaqBottomImage] = React.useState<File | null>(null)
//     const [articleNewsBlogLogoImage, setArticleNewsBlogLogoImage] = React.useState<File | null>(null)
//     const [socialImpactLogoImage, setSocialImpactLogoImage] = React.useState<File | null>(null)
//     const [galleryLogoImage, setGalleryLogoImage] = React.useState<File | null>(null)
//     const [selectedFile, setSelectedFile] = useState<File | null>(null);
//     const [previewUrl, setPreviewUrl] = useState<string | null>(null);

//     const [contentItems, setContentItems] = React.useState([{ type: "video", value: "" }])

//     // Add state for selected design and image preview
//     const [selectedDesign, setSelectedDesign] = useState<string | null>(null)
//     const [previewImage, setPreviewImage] = useState<string | null>(null)
//     // Add this line to track if the form should be shown
//     const [showForm, setShowForm] = useState(false)

//     useEffect(() => {
//         dispatch(fetchMonthlyEventConfig(eventId))
//     }, [])

//     console.log("The cData value is monthly Event Page Config:", cData)

//     useEffect(() => {
//         if (eventId) {
//             dispatch(fetchSingleMonthlyEventList(eventId))
//             dispatch(updateMonthlyConfigData({ ["eventId"]: eventId }))
//         }
//     }, [eventId])

//     const form = useForm({})

//     const handleInputChange = (e: any) => {
//         const { name, value, type, files, checked } = e.target
//         console.log("The name and value is:", name, value)
//         dispatch(
//             updateMonthlyConfigData({
//                 [name]: type === "file" ? files[0] : type === "checkbox" ? checked : type === "number" ? Number(value) : value,
//             }),
//         )
//     }

//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const file = e.target.files?.[0];
//         setSelectedFile(file || null);

//         if (file && file.type.startsWith("image/")) {
//             const reader = new FileReader();
//             reader.onload = () => setPreviewUrl(reader.result as string);
//             reader.readAsDataURL(file);
//         } else {
//             setPreviewUrl(null);
//         }
//     };

//     const handleSubmit = () => {
//         try {
//             // Include the selected design in the submission
//             dispatch(updateMonthlyConfigData({ designTemplate: selectedDesign }))

//             dispatch(addEditMonthlyEvnetConfig(eventId)).then((response: any) => {
//                 if (!response?.error) {
//                     setOverviewBackgroundImage(null)
//                     setFaqBottomImage(null)
//                     setArticleNewsBlogLogoImage(null)
//                     setSocialImpactLogoImage(null)
//                     setGalleryLogoImage(null)
//                     toast.success(response?.payload?.message)
//                 } else {
//                     toast.error(response.payload)
//                 }
//             })
//         } catch (error) {
//             toast.error("Something Went Wrong")
//         }
//     }

//     const handleAddContent = () => {
//         setContentItems([...contentItems, { type: "video", value: "" }])
//     }

//     console.log("The contentItems Value is:", contentItems)

//     const handleRemoveContent = (index: number) => {
//         if (contentItems.length > 1) {
//             setContentItems(contentItems.filter((_, i) => i !== index))
//         }
//     }

//     const handleContentTypeChange = (index: number, type: string) => {
//         const updatedItems = [...contentItems]
//         updatedItems[index] = { type, value: "" }
//         setContentItems(updatedItems)
//         // dispatch(updateMonthlyConfigData({ "aboutEventMultipleVideoSection.content": updatedItems }));
//     }

//     const textAlignment = [
//         { name: "Left", _id: "left" },
//         { name: "Center", _id: "center" },
//         { name: "Right", _id: "right" },
//     ]

//     // Function to open image preview
//     const openImagePreview = (imageSrc: string) => {
//         setPreviewImage(imageSrc)
//     }

//     // Design options with their image sources
//     const designOptions = [
//         { id: "design1", src: design1.src },
//         { id: "design2", src: design2.src },
//         { id: "design3", src: design3.src },
//     ]

//     return (
//         <PageContainer scrollable>
//             <Card className="mx-auto mb-16 w-full">
//                 <CardHeader>
//                     <CardTitle className="text-left text-2xl font-bold">Overview Page</CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                     <div>
//                         <h3 className="text-lg font-medium mb-4">Select a design template:</h3>
//                         <RadioGroup
//                             value={selectedDesign || ""}
//                             onValueChange={(value) => {
//                                 setSelectedDesign(value)
//                                 setShowForm(true) // Show the form when a design is selected
//                             }}
//                             className="flex flex-wrap justify-between gap-4"
//                         >
//                             {designOptions.map((design) => (
//                                 <div key={design.id} className="flex flex-col items-center">
//                                     <div
//                                         className={`w-64 h-64 border-2 rounded-md overflow-hidden cursor-pointer ${selectedDesign === design.id ? "border-primary" : "border-gray-200"
//                                             }`}
//                                         onClick={() => {
//                                             setSelectedDesign(design.id)
//                                             setShowForm(true) // Show the form when a design is selected
//                                         }}
//                                     >
//                                         <img
//                                             src={design.src || "/placeholder.svg"}
//                                             alt={`Design ${design.id}`}
//                                             className="w-full h-full object-cover"
//                                             onClick={(e) => {
//                                                 e.stopPropagation()
//                                                 openImagePreview(design.src)
//                                             }}
//                                         />
//                                     </div>
//                                     <div className="flex items-center mt-2 gap-2">
//                                         <RadioGroupItem value={design.id} id={design.id} className="h-5 w-5" />
//                                         <label htmlFor={design.id} className="cursor-pointer text-center">
//                                             Design {design.id.replace("design", "")}
//                                         </label>
//                                     </div>
//                                 </div>
//                             ))}
//                         </RadioGroup>
//                     </div>
//                     {/* Form sections based on selected design */}
//                     {showForm && (
//                         <div className="mt-8 border-t pt-6">
//                             <h3 className="text-lg font-medium mb-4">Configure Design {selectedDesign?.replace("design", "")}</h3>

//                             {selectedDesign === "design1" && (
//                                 <div className="space-y-6">
//                                     {/* <h4 className="font-medium text-lg">Design 1 Configuration</h4> */}

//                                     <div className="border rounded-lg p-4 bg-gray-50">
//                                         <h5 className="font-medium mb-3">Heading Section</h5>

//                                         <Tabs defaultValue="English" className="w-full">
//                                             <TabsList className="flex w-full space-x-2 p-0 mb-4">
//                                                 <TabsTrigger
//                                                     value="English"
//                                                     className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
//                                                 >
//                                                     English
//                                                 </TabsTrigger>
//                                                 <TabsTrigger
//                                                     value="Hindi"
//                                                     className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
//                                                 >
//                                                     Hindi
//                                                 </TabsTrigger>
//                                             </TabsList>

//                                             <TabsContent value="English" className="space-y-4">

//                                                 <div>
//                                                     <label className="text-sm font-medium mb-1 block">Title</label>
//                                                     <input
//                                                         name="title.en"
//                                                         className="w-full p-2 border rounded-md"
//                                                         placeholder="Enter your Title in English"
//                                                         // value={cData?.title?.en || ''}
//                                                         onChange={handleInputChange}
//                                                     />
//                                                 </div>

//                                                 <div className="mt-4">
//                                                     <label className="text-sm font-medium mb-1 block">Description</label>
//                                                     <CustomTextEditor
//                                                         name="description.en"
//                                                         // value={cData?.description?.en || ''}
//                                                         onChange={(value) => {
//                                                             dispatch(
//                                                                 updateMonthlyConfigData({
//                                                                     "description.en": value
//                                                                 })
//                                                             );
//                                                         }}
//                                                     />
//                                                 </div>
//                                             </TabsContent>

//                                             <TabsContent value="Hindi" className="space-y-4">
//                                                 <div>
//                                                     <label className="text-sm font-medium mb-1 block">Title</label>
//                                                     <input
//                                                         name="title.hi"
//                                                         className="w-full p-2 border rounded-md"
//                                                         placeholder="Enter your Title in Hindi"
//                                                         // value={cData?.title?.hi || ''}
//                                                         onChange={handleInputChange}
//                                                     />
//                                                 </div>

//                                                 <div className="mt-4">
//                                                     <label className="text-sm font-medium mb-1 block">Description</label>
//                                                     <CustomTextEditor
//                                                         name="description.hi"
//                                                         // value={cData?.description?.hi || ''}
//                                                         onChange={(value) => {
//                                                             dispatch(
//                                                                 updateMonthlyConfigData({
//                                                                     "description.hi": value
//                                                                 })
//                                                             );
//                                                         }}
//                                                     />
//                                                 </div>
//                                             </TabsContent>
//                                         </Tabs>
//                                         <div className="space-y-3 mt-4">
//                                             <label className="block font-medium text-sm text-gray-700">
//                                                 Gallery Image
//                                             </label>

//                                             <input
//                                                 type="file"
//                                                 accept="image/*"
//                                                 onChange={handleChange}
//                                                 className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
//                  file:rounded-full file:border-0 file:text-sm file:font-semibold
//                  file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
//                                             />

//                                             {previewUrl && (
//                                                 <div className="max-h-48 space-y-4">
//                                                     <div className="border rounded-md p-2 shadow-sm">
//                                                         <img
//                                                             src={previewUrl}
//                                                             alt="Preview"
//                                                             className="max-h-48 object-contain rounded-md"
//                                                         />
//                                                     </div>
//                                                 </div>
//                                             )}
//                                         </div>
//                                         <FormItem className="space-y-3">
//                   <FormLabel>Banner Image</FormLabel>

//                   <FileUploader
//                     value={bannerImage ? [bannerImage] : []}
//                     onValueChange={(newFiles: any) => {
//                       setBannerImage(newFiles[0] || null);
//                       handleInputChange({
//                         target: {
//                           name: 'banner_image',
//                           type: 'file',
//                           files: newFiles
//                         }
//                       });
//                     }}
//                     accept={{ 'image/*': [] }}
//                     maxSize={1024 * 1024 * 2}
//                   />

//                   {typeof (bData as IHomeBanner)?.banner_image === 'string' && (
//                     <div className="max-h-48 space-y-4">
//                       <FileViewCard
//                         existingImageURL={(bData as IHomeBanner)?.banner_image}
//                       />
//                     </div>
//                   )}
//                 </FormItem>

//                 <div className="space-y-3">
//                   <Label htmlFor="backgroundColor">Background Color</Label>

//                   <Switch
//                     className="!m-0"
//                     checked={(bData as IHomeBanner)?.backgroundStatus}
//                     onCheckedChange={(checked: any) =>
//                       handleInputChange({
//                         target: {
//                           type: 'checkbox',
//                           name: 'backgroundStatus',
//                           checked
//                         }
//                       })
//                     }
//                     aria-label="Toggle Active Status"
//                   />

//                   {(bData as IHomeBanner)?.backgroundStatus && (
//                     <div className="flex items-center gap-2">
//                       {/* Color Picker */}
//                       <Input
//                         type="color"
//                         name="backgroundColor"
//                         value={
//                           (bData as IHomeBanner)?.backgroundColor || '#000000'
//                         }
//                         onChange={handleInputChange}
//                         className="h-10 w-12 cursor-pointer p-1"
//                       />

//                       {/* Hex Code Input */}
//                       <Input
//                         type="text"
//                         name="backgroundColor"
//                         value={
//                           (bData as IHomeBanner)?.backgroundColor || '#000000'
//                         }
//                         // onChange={handleInputChange}
//                         placeholder="Enter color hex code"
//                         className="flex-1"
//                       />
//                     </div>
//                   )}
//                 </div>
//                                     </div>
//                                 </div>
//                             )}

//                             {selectedDesign === "design2" && (
//                                 <div className="space-y-4">
//                                     <h4 className="font-medium">Design 2 Configuration</h4>

//                                 </div>
//                             )}

//                             {selectedDesign === "design3" && (
//                                 <div className="space-y-4">
//                                     <h4 className="font-medium">Design 3 Configuration</h4>

//                                 </div>
//                             )}
//                         </div>
//                     )}
//                 </CardContent>
//                 <CardFooter
//                     style={{
//                         display: "flex",
//                         justifyContent: "center",
//                         marginBottom: "1rem",
//                     }}
//                 >
//                     <Button type="submit" onClick={() => handleSubmit()} disabled={!!addEditLoading || !selectedDesign}>
//                         {addEditLoading ? (
//                             <>
//                                 <Loader2 className="mr-2 h-4 w-4 animate-spin" />
//                                 Submit...
//                             </>
//                         ) : (
//                             "Submit"
//                         )}
//                     </Button>
//                 </CardFooter>
//             </Card>

//             {/* Image Preview Dialog */}
//             <Dialog open={!!previewImage} onOpenChange={(open) => !open && setPreviewImage(null)}>
//                 <DialogContent className="sm:max-w-3xl">
//                     <div className="relative w-full">
//                         <DialogClose className="absolute right-0 top-0 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
//                             {/* <X className="h-14 w-14" /> */}
//                         </DialogClose>
//                         {previewImage && (
//                             <img
//                                 src={previewImage || "/placeholder.svg"}
//                                 alt="Design Preview"
//                                 className="w-full h-auto object-contain max-h-[80vh]"
//                             />
//                         )}
//                     </div>
//                 </DialogContent>
//             </Dialog>
//         </PageContainer>
//     )
// }

// export default Page

'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Dialog, DialogContent, DialogClose } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Form, FormField, FormItem, FormLabel } from '@/components/ui/form';
import { Loader2, X } from 'lucide-react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import PageContainer from '@/components/layout/page-container';
import design1 from '../overview/utils/sec1.png';
import design2 from '../overview/utils/sec2.png';
import design3 from '../overview/utils/sec3.png';

const formSchema = z.object({
  title: z.object({
    en: z.string(),
    hi: z.string()
  }),
  description: z.object({
    en: z.string(),
    hi: z.string()
  }),
  backgroundStatus: z.boolean(),
  backgroundColor: z.string()
});

const Page = () => {
  const [selectedDesign, setSelectedDesign] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [bannerImage, setBannerImage] = useState<File | null>(null);
  const [bottomImage, setBottomImage] = useState<File | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: { en: '', hi: '' },
      description: { en: '', hi: '' },
      backgroundStatus: false,
      backgroundColor: '#000000'
    }
  });

  // Design options with placeholder image sources
  const designOptions = [
    { id: 'design1', src: { design1 } },
    { id: 'design2', src: { design2 } },
    { id: 'design3', src: { design3 } }
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFile(file || null);

    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = () => setPreviewUrl(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreviewUrl(null);
    }
  };

  const onSubmit = (data: z.infer<typeof formSchema>) => {
    setLoading(true);
    console.log(data);

    setTimeout(() => {
      setLoading(false);
      alert('Form submitted successfully!');
    }, 1500);
  };

  return (
    <PageContainer>
      <div className="container mx-auto px-4 py-8">
        <Card className="mx-auto mb-16 w-full">
          <CardHeader>
            <CardTitle className="text-left text-2xl font-bold">
              Overview Page
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <h3 className="mb-4 text-lg font-medium">
                Select a design template:
              </h3>
              <RadioGroup
                value={selectedDesign || ''}
                onValueChange={(value) => {
                  setSelectedDesign(value);
                  setShowForm(true);
                }}
                className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
              >
                {designOptions.map((design) => (
                  <div key={design.id} className="flex flex-col items-center">
                    <div
                      className={`relative aspect-video w-full cursor-pointer overflow-hidden rounded-md border-2 ${
                        selectedDesign === design.id
                          ? 'border-primary'
                          : 'border-gray-200'
                      }`}
                      onClick={() => {
                        setSelectedDesign(design.id);
                        setShowForm(true);
                      }}
                    >
                      <img
                        src={design.src}
                        alt={`Design ${design.id}`}
                        className="h-full w-full object-cover"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewImage(design.src);
                        }}
                      />
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <RadioGroupItem value={design.id} id={design.id} />
                      <label htmlFor={design.id} className="cursor-pointer">
                        Design {design.id.replace('design', '')}
                      </label>
                    </div>
                  </div>
                ))}
              </RadioGroup>
            </div>

            {showForm && (
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="mt-8 border-t pt-6"
                >
                  <h3 className="mb-4 text-lg font-medium">
                    Configure Design {selectedDesign?.replace('design', '')}
                  </h3>

                  {selectedDesign === 'design1' && (
                    <div className="space-y-6">
                      <div className="rounded-lg border bg-gray-50 p-4">
                        <h5 className="mb-3 font-medium">Heading Section</h5>

                        <Tabs defaultValue="English" className="w-full">
                          <TabsList className="mb-4 grid w-full grid-cols-2">
                            <TabsTrigger value="English">English</TabsTrigger>
                            <TabsTrigger value="Hindi">Hindi</TabsTrigger>
                          </TabsList>

                          <TabsContent value="English" className="space-y-4">
                            <FormField
                              control={form.control}
                              name="title.en"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Title</FormLabel>
                                  <input
                                    {...field}
                                    className="w-full rounded-md border p-2"
                                    placeholder="Enter your Title in English"
                                  />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="description.en"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Description</FormLabel>
                                  <textarea
                                    {...field}
                                    className="min-h-[8rem] w-full rounded-md border p-2"
                                    placeholder="Enter description in English"
                                  />
                                </FormItem>
                              )}
                            />
                          </TabsContent>

                          <TabsContent value="Hindi" className="space-y-4">
                            <FormField
                              control={form.control}
                              name="title.hi"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Title</FormLabel>
                                  <input
                                    {...field}
                                    className="w-full rounded-md border p-2"
                                    placeholder="Enter your Title in Hindi"
                                  />
                                </FormItem>
                              )}
                            />

                            <FormField
                              control={form.control}
                              name="description.hi"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel>Description</FormLabel>
                                  <textarea
                                    {...field}
                                    className="min-h-[8rem] w-full rounded-md border p-2"
                                    placeholder="Enter description in Hindi"
                                  />
                                </FormItem>
                              )}
                            />
                          </TabsContent>
                        </Tabs>

                        <FormItem className="mt-4 space-y-3">
                          <FormLabel>Bottom Image</FormLabel>

                          <div className="flex w-full items-center justify-center">
                            <label className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100">
                              <div className="flex flex-col items-center justify-center pb-6 pt-5">
                                <svg
                                  className="mb-4 h-8 w-8 text-gray-500"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 20 16"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                                  />
                                </svg>
                                <p className="mb-2 text-sm text-gray-500">
                                  <span className="font-semibold">
                                    Click to upload
                                  </span>{' '}
                                  or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                  SVG, PNG, JPG or GIF (MAX. 2MB)
                                </p>
                              </div>
                              <input
                                id="dropzone-file"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  setBottomImage(file || null);
                                }}
                              />
                            </label>
                          </div>

                          {bottomImage && (
                            <div className="mt-4">
                              <div className="rounded-md border p-2 shadow-sm">
                                <p className="text-sm text-gray-500">
                                  File selected: {bottomImage.name}
                                </p>
                              </div>
                            </div>
                          )}
                        </FormItem>

                        <FormItem className="mt-4 space-y-3">
                          <FormLabel>Banner Image</FormLabel>

                          <div className="flex w-full items-center justify-center">
                            <label className="flex h-32 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100">
                              <div className="flex flex-col items-center justify-center pb-6 pt-5">
                                <svg
                                  className="mb-4 h-8 w-8 text-gray-500"
                                  aria-hidden="true"
                                  xmlns="http://www.w3.org/2000/svg"
                                  fill="none"
                                  viewBox="0 0 20 16"
                                >
                                  <path
                                    stroke="currentColor"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth="2"
                                    d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                                  />
                                </svg>
                                <p className="mb-2 text-sm text-gray-500">
                                  <span className="font-semibold">
                                    Click to upload
                                  </span>{' '}
                                  or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                  SVG, PNG, JPG or GIF (MAX. 2MB)
                                </p>
                              </div>
                              <input
                                id="dropzone-file"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  setBannerImage(file || null);
                                }}
                              />
                            </label>
                          </div>

                          {bannerImage && (
                            <div className="mt-4">
                              <div className="rounded-md border p-2 shadow-sm">
                                <p className="text-sm text-gray-500">
                                  File selected: {bannerImage.name}
                                </p>
                              </div>
                            </div>
                          )}
                        </FormItem>

                        <div className="mt-4 space-y-3">
                          <FormField
                            control={form.control}
                            name="backgroundStatus"
                            render={({ field }) => (
                              <FormItem className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={field.value}
                                  onChange={field.onChange}
                                  className="h-4 w-4"
                                />
                                <FormLabel>Enable background color</FormLabel>
                              </FormItem>
                            )}
                          />

                          {form.watch('backgroundStatus') && (
                            <FormField
                              control={form.control}
                              name="backgroundColor"
                              render={({ field }) => (
                                <FormItem>
                                  <div className="mt-2 flex items-center gap-2">
                                    <input
                                      type="color"
                                      {...field}
                                      className="h-10 w-12 cursor-pointer p-1"
                                    />
                                    <input
                                      type="text"
                                      {...field}
                                      placeholder="Enter color hex code"
                                      className="flex-1 rounded-md border p-2"
                                    />
                                  </div>
                                </FormItem>
                              )}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedDesign === 'design2' && (
                    <div className="space-y-4">
                      <h4 className="font-medium">Design 2 Configuration</h4>
                      <p className="text-gray-500">
                        Configuration options for Design 2 would appear here.
                      </p>
                    </div>
                  )}

                  {selectedDesign === 'design3' && (
                    <div className="space-y-4">
                      <h4 className="font-medium">Design 3 Configuration</h4>
                      <p className="text-gray-500">
                        Configuration options for Design 3 would appear here.
                      </p>
                    </div>
                  )}

                  <CardFooter className="flex justify-center px-0 pb-4">
                    <Button type="submit" disabled={loading || !selectedDesign}>
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        'Submit'
                      )}
                    </Button>
                  </CardFooter>
                </form>
              </Form>
            )}
          </CardContent>
        </Card>

        <Dialog
          open={!!previewImage}
          onOpenChange={(open) => !open && setPreviewImage(null)}
        >
          <DialogContent className="sm:max-w-3xl">
            <div className="relative w-full">
              <DialogClose className="absolute right-2 top-2 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </DialogClose>
              {previewImage && (
                <img
                  src={previewImage}
                  alt="Design Preview"
                  className="h-auto max-h-[80vh] w-full object-contain"
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PageContainer>
  );
};

export default Page;
