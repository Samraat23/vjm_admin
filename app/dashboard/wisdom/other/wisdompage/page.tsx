'use client';
import { FileCard, FileUploader, FileViewCard } from '@/components/file-uploader';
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
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import dynamic from 'next/dynamic';
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import { ReactQuillModuels } from '@/utils/ReactQuillModules';
import 'react-quill/dist/quill.snow.css';
import { addEditWisdomConfigPage, fetchWisdomConfigPage, IWisdomConfigPage, updateWisdomConfigPage } from '@/redux/slices/configSlice';

const Page = () => {
    const params = useSearchParams();
    const entityId = params.get('id');
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { wisdomPageConfigState: { loading, data: cData = [] } } = useAppSelector((state) => state.config)
    const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(null);
    const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
    const [appBannerImage, setAppBannerImage] = React.useState<File | null>(null);



    useEffect(() => {
        dispatch(fetchWisdomConfigPage(null))
    }, [])
    console.log("The cData value is:", cData);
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

    const handleInputChange = (e: any) => {
        const { name, value, type, files, checked } = e.target;
        dispatch(
            updateWisdomConfigPage({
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

    const handleSubmit = () => {
        const requiredFields: (keyof IWisdomConfigPage)[] = ["metaTitle", "metaDescription", "metaKeyword"];

        const missingFields = requiredFields.filter(
            (field) => !(cData as IWisdomConfigPage)?.[field]
        );

        if (missingFields.length > 0) {
            const fieldLabels: { [key in keyof IWisdomConfigPage]?: string } = {
                metaTitle: "metaTitle",
                metaDescription: "metaDescription",
                metaKeyword: "metaKeywords"
            };

            const missingFieldLabels = missingFields.map((field) => fieldLabels[field] || field);
            toast.error(`Please fill the required fields: ${missingFieldLabels.join(", ")}`);
            return;
        }

        try {
            dispatch(addEditWisdomConfigPage(null)).then((response: any) => {
                if (!response?.error) {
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

    console.log("The bannerImage type value is:", cData)

    return (
        <PageContainer scrollable>
            <Card className="mx-auto mb-16 w-full">
                <CardHeader>
                    <CardTitle className="text-left text-2xl font-bold">
                        Wisdom Page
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
                                                <form className="space-y-8">
                                                    {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}

                                                    <CustomTextField
                                                        name="metaTitle"
                                                        // control={form.control}
                                                        label="Meta Title"
                                                        placeholder="Enter your Meta Title"
                                                        value={(cData as IWisdomConfigPage)?.metaTitle}
                                                        onChange={handleInputChange}
                                                    />
                                                    <CustomTextField
                                                        name="metaDescription"
                                                        // control={form.control}
                                                        label="Meta Description"
                                                        placeholder="Enter your Meta Description"
                                                        value={(cData as IWisdomConfigPage)?.metaDescription}
                                                        onChange={handleInputChange}
                                                    />
                                                    <CustomTextField
                                                        name="metaKeyword"
                                                        // control={form.control}
                                                        label="Meta keywords"
                                                        placeholder="Enter your Meta Keywords"
                                                        value={(cData as IWisdomConfigPage)?.metaKeyword || ''}
                                                        onChange={handleInputChange}
                                                    />
                                                    {/* </div> */}
                                                </form>
                                            </CardContent>
                                        </Card>
                                    </TabsContent>
                                    

                                    {/* App Tab Content */}
                                    <TabsContent value="app">
                                        <Card>
                                            <CardHeader className='flex justify-center gap-5 flex-row items-center'>
                                                <CardTitle className=''>WISDOM PAGE CONFIG APPLICATION</CardTitle>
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
                                                    <div>
                                                        <CardHeader className='flex justify-between flex-row items-center'>
                                                            <CardTitle>APPLICATION-ENGLISH</CardTitle>
                                                        </CardHeader>

                                                        <CardContent className="space-y-2">

                                                            <div className="space-y-1">
                                                                <Label htmlFor="app.title.en">Title</Label>
                                                                <ReactQuill theme="snow" modules={ReactQuillModuels} value={(cData as IWisdomConfigPage)?.app?.title?.en || ""} onChange={(value) => handleInputChange({ target: { name: "app.title.en", value: value, type: "text" } })} />
                                                            </div>
                                                            
                                                        </CardContent>
                                                    </div>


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

export default Page;
