// 'use client';

// export default function () {
//     return (
//         <div>
//             <div className="flex gap-5">
//                 <Dialog open={open} onOpenChange={setOpen}>
//                     <DialogTrigger asChild>
//                         <Button variant="default">
//                             <Plus className="mr-2 h-4 w-4" /> Add New
//                         </Button>
//                     </DialogTrigger>
//                     <DialogContent className="sm:max-w-[700px]">
//                         <DialogHeader>
//                             <DialogTitle>Add FAQ</DialogTitle>
//                         </DialogHeader>
//                         <>
//                             <Form {...form}>
//                                 <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
//                                     <div className="grid gap-4 py-4">
//                                         <CustomTextField
//                                             name="regarding"
//                                             label="Regarding"
//                                             value="Regarding Text"
//                                             placeholder='Enter this FAQ is Regarding' />
//                                         <Tabs defaultValue="English" className="mt-4 w-full">
//                                             <TabsList className="flex w-full space-x-2 p-0">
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

//                                             <TabsContent value="English">
//                                                 <>
//                                                     <div className="space-y-1">
//                                                         {/* <Label htmlFor="name">Question</Label> */}
//                                                         <CustomTextField
//                                                             label="Question"
//                                                             name="web.question.en"
//                                                             multiple
//                                                             placeholder="Enter Your Question"
//                                                         // value={(bData as IFaq)?.web?.question?.en || ''}
//                                                         // onChange={handleInputChange}
//                                                         />
//                                                     </div>
//                                                     <div className="space-y-1">
//                                                         {/* <Label htmlFor="name">Answer</Label> */}
//                                                         <CustomTextField
//                                                             label="Answer"
//                                                             multiple
//                                                             name="web.answer.en"
//                                                             placeholder="Enter Your Answer"
//                                                         // value={(bData as IFaq)?.web?.answer?.en}
//                                                         // onChange={handleInputChange}
//                                                         />
//                                                     </div>
//                                                 </>
//                                             </TabsContent>

//                                             <TabsContent value="Hindi">
//                                                 <>
//                                                     <div className="space-y-2">
//                                                         {/* <Label htmlFor="name">Question</Label> */}
//                                                         <CustomTextField
//                                                             multiple
//                                                             label="Question"
//                                                             name="web.question.hi"
//                                                             placeholder="Enter Your Question"
//                                                         // value={(bData as IFaq)?.web?.question?.hi || ''}
//                                                         // onChange={handleInputChange}
//                                                         />
//                                                     </div>
//                                                     <div className="space-y-2">
//                                                         {/* <Label htmlFor="name">Answer</Label> */}
//                                                         <CustomTextField
//                                                             multiple
//                                                             label='Answer'
//                                                             name="web.answer.hi"
//                                                             placeholder="Enter Your Answer"
//                                                         // aria-controls={form.control}
//                                                         // value={(bData as IFaq)?.web?.answer?.hi}
//                                                         // onChange={handleInputChange}
//                                                         />
//                                                     </div>
//                                                 </>
//                                             </TabsContent>
//                                         </Tabs>
//                                     </div>
//                                 </form>
//                             </Form>
//                         </>
//                         <DialogFooter>
//                             <Button type="button" onClick={handleSave}>
//                                 Save changes
//                             </Button>
//                         </DialogFooter>
//                     </DialogContent>
//                 </Dialog>
//             </div>
//         </div>
//     )
// }
