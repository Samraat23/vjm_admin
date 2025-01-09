'use client';
import { FileUploader } from '@/components/file-uploader';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle
} from '@/components/ui/card';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import slugify from "slugify";
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { addEditWisdomCategory, fetchSingleWisdomCategory, IWisdomCategory, updateWisdomCategoryData } from '@/redux/slices/wisdomSlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export default function CategoryForm() {
    const params = useSearchParams();
    const entityId = params.get('id');
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { singleWisdomCategoryState: { loading, data: cData = [] } } = useAppSelector((state) => state.wisdom)
    const [files, setFiles] = React.useState<File[]>([]);

    const [bannerImage, setBannerImage] = React.useState<File | null>(null);
    const [logoImage, setLogoImage] = React.useState<File | null>(null);
    const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

    console.log("The files value is:", files);

    const form = useForm({
        defaultValues: {
            name: "",
            slug: "",
            metaTitle: "",
            metaDescription: "",
            metaKeyword: "",
            bannerImage: "",
            logoImage: "",
        }
    });

    console.log("The cData value is:", cData);


    useEffect(() => {
        const name = (cData as IWisdomCategory)?.name;
        if (name) {
            const generatedSlug = slugify(name, {
                lower: true,
                strict: true,
                trim: true,
            });
            dispatch(updateWisdomCategoryData({ ['slug']: generatedSlug }));
        }
    }, [(cData as IWisdomCategory)?.name]);


    console.log("The form slug value  is:", form.getValues('slug'))
    useEffect(() => {
        if (entityId) {
            dispatch(fetchSingleWisdomCategory(entityId))
        }
    }, [entityId])

    const handleInputChange = (e: any) => {
        const { name, value, type, files, checked } = e.target;
        dispatch(
            updateWisdomCategoryData({
                [name]:
                    type === 'file'
                        ? files[0]
                        : type === 'checkbox'
                            ? checked
                            : type === 'number'
                                ? Number(value)
                                : value
            })
        );
    };

    // function onSubmit() {
    //     dispatch(addEditWisdomCategory(entityId || null))
    //         .then((response) => {
    //             if (response.payload.success) {
    //                 router.push('/dashboard/wisdom/category');
    //                 toast.success(response.payload.message);
    //             }
    //         })
    //         .catch((err) => console.error('Error:', err));
    // }

    const handleSubmit = () => {
        console.log("The handleSubmit Button is Called");
        try {
            dispatch(addEditWisdomCategory(entityId || null)).then((response: any) => {
                console.log("The response value is:", response)
                if (!response?.error) {
                    router.push('/dashboard/wisdom/category');
                    toast.success(response?.payload?.message);
                } else {
                    toast.error(response.payload)
                }
            })
        } catch (error) {
            toast.error(
                "Something Went Wrong"
            );
        }
    }
    return (
        <PageContainer scrollable>
            <Card className="mx-auto mb-16 w-full">
                <CardHeader>
                    <CardTitle className="text-left text-2xl font-bold">
                        Wisdom Category
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
                            <div className="flex items-center space-x-2">
                                <Tabs defaultValue="seo" className="mt-4 w-full">
                                    <TabsList className="flex w-full space-x-1 p-0">
                                        <TabsTrigger
                                            value="seo"
                                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                        >
                                            GENERAL & SEO
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="web"
                                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                        >
                                            WEB
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="app"
                                            className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                        >
                                            APP
                                        </TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="seo">
                                        <Card className="mx-auto mb-16 w-full">
                                            <CardHeader>
                                                <CardTitle className="text-left text-lg font-bold">
                                                    GENERAL & SEO DETAILS
                                                </CardTitle>
                                            </CardHeader>
                                            <CardContent>
                                                <Form {...form}>
                                                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-8">
                                                        {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                                                        <CustomTextField
                                                            name="name"
                                                            // control={form.control}
                                                            label="Name"
                                                            placeholder="Enter your Wisdom Category Name"
                                                            value={(cData as IWisdomCategory)?.name}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="slug"
                                                            // control={form.control}
                                                            label="Slug"
                                                            placeholder="Enter your Slug"
                                                            value={(cData as IWisdomCategory)?.slug}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="sequence"
                                                            // control={form.control}
                                                            label="Sequence"
                                                            placeholder="Enter your Sequence"
                                                            type="number"
                                                            value={(cData as IWisdomCategory)?.sequence || ''}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaTitle"
                                                            // control={form.control}
                                                            label="Meta Title"
                                                            placeholder="Enter your Meta Title"
                                                            value={(cData as IWisdomCategory)?.metaTitle}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaDescription"
                                                            // control={form.control}
                                                            label="Meta Description"
                                                            placeholder="Enter your Meta Description"
                                                            value={(cData as IWisdomCategory)?.metaDescription}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaKeywords"
                                                            // control={form.control}
                                                            label="Meta keywords"
                                                            placeholder="Enter your Meta Keywords"
                                                            value={(cData as IWisdomCategory)?.metaKeyword}
                                                            onChange={handleInputChange}
                                                        />

                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Banner Image</FormLabel>
                                                            <FileUploader
                                                                value={bannerImage ? [bannerImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    console.log("The newFiles value is:", newFiles);
                                                                    // Ensure proper handling of the files, and set state accordingly
                                                                    setBannerImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'banner_image', type: "file", files: newFiles } });
                                                                }}
                                                                accept={{ 'image/*': [] }}
                                                                maxSize={1024 * 1024 * 2} // 2MB max size
                                                            />
                                                        </FormItem>
                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Logo Image</FormLabel>
                                                            <FileUploader
                                                                value={logoImage ? [logoImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setLogoImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'logo_image', type: 'file', files: newFiles } });
                                                                }}
                                                                // onUpload={handleInputChange}
                                                                accept={{ 'image/*': [] }}
                                                                // maxFiles={2}
                                                                maxSize={1024 * 1024 * 2}
                                                            // multiple
                                                            />
                                                        </FormItem>
                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Thumbnail Image</FormLabel>
                                                            <FileUploader
                                                                value={thumbnailImage ? [thumbnailImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setThumbnailImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'thumbnail_image', type: "file", files: newFiles } });
                                                                }}
                                                                // onUpload={handleInputChange}
                                                                accept={{ 'image/*': [] }}
                                                                // maxFiles={2}
                                                                maxSize={1024 * 1024 * 2}
                                                            // multiple
                                                            />
                                                        </FormItem>
                                                        {/* </div> */}
                                                    </form>
                                                </Form>
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                                    {/* Web Tab Content */}
                                    <TabsContent value="web">
                                        <Card>
                                            <CardHeader className='flex justify-center gap-5 flex-row items-center'>
                                                <CardTitle>WISDOM CATEGORY WEB STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(cData as IWisdomCategory)?.web?.active}
                                                    // onCheckedChange={handleToggle}
                                                    onCheckedChange={(checked: any) =>
                                                        handleInputChange({
                                                            target: {
                                                                type: 'checkbox',
                                                                name: 'web.active',
                                                                checked,
                                                            },
                                                        })
                                                    }
                                                    aria-label="Toggle Active Status"
                                                />
                                            </CardHeader>
                                            <Tabs defaultValue="English" className="mt-4 w-full">
                                                <TabsList className="flex w-full space-x-2 p-0">
                                                    <TabsTrigger
                                                        value="English"
                                                        className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                                    >
                                                        English
                                                    </TabsTrigger>
                                                    <TabsTrigger
                                                        value="Hindi"
                                                        className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                                    >
                                                        Hindi
                                                    </TabsTrigger>
                                                </TabsList>

                                                <TabsContent value="English">
                                                    <CardHeader className='flex justify-between flex-row items-center'>
                                                        <CardTitle>WEB-ENGLISH</CardTitle>
                                                        {/* <Switch
                                                            checked={(cData as IWisdomCategory)?.web?.active}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                                                    </CardHeader>

                                                    <CardContent className="space-y-2">
                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Title</Label>
                                                            <Input
                                                                name="web.title.en"
                                                                placeholder="Enter your Title"
                                                                value={(cData as IWisdomCategory)?.web?.title?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="web.shortDescription.en"
                                                                placeholder="Enter your Short Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.web?.shortDescription?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label htmlFor="username">Descripton</Label>
                                                            <Input
                                                                name="web.description.en"
                                                                placeholder="Enter Your Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.web?.description?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </CardContent>


                                                </TabsContent>

                                                {/* Hindi Content */}
                                                <TabsContent value="Hindi">
                                                    <CardHeader className='flex justify-between flex-row items-center'>
                                                        <CardTitle>WEB-HINDI</CardTitle>
                                                        {/* <Switch
                                                            checked={false}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                                                    </CardHeader>

                                                    {/* English Form */}
                                                    <CardContent className="space-y-2">
                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Title</Label>
                                                            <Input
                                                                name="web.title.hi"
                                                                placeholder="Enter your Title"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.web?.title?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="web.shortDescription.hi"
                                                                placeholder="Enter your Short Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.web?.shortDescription?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label htmlFor="username">Descripton</Label>
                                                            <Input
                                                                name="web.description.hi"
                                                                placeholder="Enter Your Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.web?.description?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </CardContent>


                                                </TabsContent>
                                            </Tabs>
                                        </Card>
                                    </TabsContent>

                                    {/* App Tab Content */}
                                    <TabsContent value="app">
                                        <Card>
                                            <CardHeader className='flex justify-center gap-5 flex-row items-center'>
                                                <CardTitle className=''>WISDOM CATEGORY APP STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(cData as IWisdomCategory)?.app?.active}
                                                    onCheckedChange={(checked: any) =>
                                                        handleInputChange({
                                                            target: {
                                                                type: 'checkbox',
                                                                name: 'app.active',
                                                                checked,
                                                            },
                                                        })
                                                    }
                                                    aria-label="Toggle Active Status"
                                                />
                                            </CardHeader>
                                            <Tabs defaultValue="English" className="mt-4 w-full">
                                                <TabsList className="flex w-full space-x-2 p-0">
                                                    <TabsTrigger
                                                        value="English"
                                                        className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                                    >
                                                        English
                                                    </TabsTrigger>
                                                    <TabsTrigger
                                                        value="Hindi"
                                                        className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                                                    >
                                                        Hindi
                                                    </TabsTrigger>
                                                </TabsList>

                                                {/* English Content */}
                                                <TabsContent value="English">
                                                    <CardHeader className='flex justify-between flex-row items-center'>
                                                        <CardTitle>APP-ENGLISH</CardTitle>
                                                        {/* <Switch
                                                            checked={true}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                                                    </CardHeader>

                                                    {/* English Form */}
                                                    <CardContent className="space-y-2">
                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Title</Label>
                                                            <Input
                                                                name="app.title.en"
                                                                placeholder="Enter your Title"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomCategory)?.app?.title?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="app.shortDescription.en"
                                                                placeholder="Enter your Short Description"
                                                                value={(cData as IWisdomCategory)?.app?.shortDescription?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label htmlFor="username">Descripton</Label>
                                                            <Input
                                                                name="app.description.en"
                                                                placeholder="Enter Your Description"
                                                                value={(cData as IWisdomCategory)?.app?.description?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </CardContent>


                                                </TabsContent>

                                                {/* Hindi Content */}
                                                <TabsContent value="Hindi">
                                                    <CardHeader className='flex justify-between flex-row items-center'>
                                                        <CardTitle>APP-HINDI</CardTitle>
                                                        {/* <Switch
                                                            checked={false}
                                                            // onCheckedChange={handleToggle}
                                                            aria-label="Toggle Active Status"
                                                        /> */}
                                                    </CardHeader>

                                                    {/* English Form */}
                                                    <CardContent className="space-y-2">
                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Title</Label>
                                                            <Input
                                                                name="app.title.hi"
                                                                placeholder="Enter your Title"
                                                                value={(cData as IWisdomCategory)?.app?.title?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="app.shortDescription.hi"
                                                                placeholder="Enter your Short Description"
                                                                value={(cData as IWisdomCategory)?.app?.shortDescription?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <Label htmlFor="username">Descripton</Label>
                                                            <Input
                                                                name="app.description.hi"
                                                                placeholder="Enter Your Description"
                                                                value={(cData as IWisdomCategory)?.app?.description?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                    </CardContent>


                                                </TabsContent>
                                            </Tabs>
                                        </Card>
                                    </TabsContent>
                                </Tabs>
                            </div>
                        </form>
                    </Form>
                </CardContent>
                <CardFooter style={{ display: "flex", justifyContent: "center", marginBottom: "1rem" }}>
                    <Button type="submit" onClick={() => handleSubmit()}>Submit</Button>
                </CardFooter>
            </Card>
        </PageContainer>
    );
}
