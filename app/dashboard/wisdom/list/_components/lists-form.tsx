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
import { addEditWisdomCategory, addEditWisdomList, fetchSingleWisdomCategory, fetchSingleWisdomList, fetchWisdomCategoryList, IWisdom, IWisdomCategory, updateWisdomCategoryData, updateWisdomListData } from '@/redux/slices/wisdomSlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import dynamic from 'next/dynamic';
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false });
import { ReactQuillModuels } from '@/utils/ReactQuillModules';
import 'react-quill/dist/quill.snow.css';
import CustomDropdown from '@/utils/CustomDropdown';
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import CustomMultiSelectDropDown from '@/utils/CustomMultiSelectDropDown';


export default function ListForm() {
    const params = useSearchParams();
    const entityId = params.get('id');
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { singleWisdomCategoryState: { loading, data: cData = [] }, wisdomCategoryList: {
        loading: wisdomCategoryLoading,
        data: categoryList = [],
        //   pagination: { totalCount }
    }, singleWisdomListState: { data: wData } } = useAppSelector((state) => state.wisdom)

    const {
        tagListState: {
            loading: tagListLoading,
            data: tagsList = [],
            // pagination: { totalCount }
        }
    } = useAppSelector((state) => state.tags);
    const [files, setFiles] = React.useState<File[]>([]);
    const [bannerImage, setBannerImage] = React.useState<File | null>(null);
    const [logoImage, setLogoImage] = React.useState<File | null>(null);
    const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
    const [articleBannerImage, setArticleBannerImage] = React.useState<File | null>(null);
    const [articleThumbnailImage, setArticleThumbnailImage] = React.useState<File | null>(null);
    const [videoBannerImage, setVideoBannerImage] = React.useState<File | null>(null);
    const [videoThumbnailImage, setVideoThumbnailImage] = React.useState<File | null>(null);
    const [audioBannerImage, setAudioBannerImage] = React.useState<File | null>(null);
    const [audioThumbnailImage, setAudioThumbnailImage] = React.useState<File | null>(null);
    const [audioFile, setAudioFile] = React.useState<File | null>(null);
    const [jaagoBannerImage, setJaagoBannerImage] = React.useState<File | null>(null);
    const [jaagoThumbnailImage, setJaagoThumbnailImage] = React.useState<File | null>(null);


    const categoryListData = [
        { value: "1", label: "Category 1" },
        { value: "2", label: "Category 2" },
        { value: "3", label: "Category 3" },
    ];

    const [selectedCategories, setSelectedCategories] = React.useState<string | null>("");
    console.log("The files value is:", files);


    console.log("The selectedCategories value is:", selectedCategories);

    const contentSubType = ['article', 'video', 'audio'];


    console.log("The wisdom List data value is:", wData);

    // useEffect for Fetching the Dropdown data
    useEffect(() => {
        dispatch(fetchTagList());
        dispatch(fetchWisdomCategoryList())
    }, [])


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
        const title = (wData as IWisdom)?.title;
        if (title) {
            const generatedSlug = slugify(title, {
                lower: true,
                strict: true,
                trim: true,
            });
            dispatch(updateWisdomListData({ ['slug']: generatedSlug }));
        }
    }, [(wData as IWisdom)?.title]);


    useEffect(() => {
        if (entityId) {
            dispatch(fetchSingleWisdomList(entityId));
        }
    }, [entityId])

    const handleInputChange = (e: any) => {
        const { name, value, type, files, checked } = e.target;
        console.log("The handleInput Change is Called:", name, value, checked)
        dispatch(
            updateWisdomListData({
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
        const requiredFields: (keyof IWisdom)[] = ["title", "slug", "content_type"];

        const missingFields = requiredFields.filter(
            (field) => !(wData as IWisdom)?.[field]
        );

        if (missingFields.length > 0) {
            const fieldLabels: { [key in keyof IWisdom]?: string } = {
                title: "Title",
                slug: "Slug",
                content_type: "Content Type",
            };

            const missingFieldLabels = missingFields.map((field) => fieldLabels[field] || field);
            toast.error(`Please fill the required fields: ${missingFieldLabels.join(", ")}`);
            return;
        }

        try {
            dispatch(addEditWisdomList(entityId || null)).then((response: any) => {
                console.log("The response value is:", response)
                if (!response?.error) {
                    // router.push('/dashboard/wisdom/list');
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

    console.log("The bannerImage type value is:", typeof (wData as IWisdom)?.banner_image === "string")
    const languageData = [
        { _id: 'hi', name: "Hindi" },
        { _id: 'en', name: "English" }
    ]
    return (
        <PageContainer scrollable>
            <Card className="mx-auto mb-16 w-full">
                <CardHeader>
                    <CardTitle className="text-left text-2xl font-bold">
                        Wisdom List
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
                                                            name="title"
                                                            // control={form.control}
                                                            label="Title"
                                                            required={true}
                                                            placeholder="Enter your Wisdom List title"
                                                            value={(wData as IWisdom)?.title}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            required={true}
                                                            name="slug"
                                                            // control={form.control}
                                                            label="Slug"
                                                            placeholder="Enter your Slug"
                                                            value={(wData as IWisdom)?.slug}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="shortDescription"
                                                            // control={form.control}
                                                            label="Short Description"
                                                            required={true}
                                                            placeholder="Enter your Wisdom List Short Description"
                                                            value={(wData as IWisdom)?.shortDescription}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="sequence"
                                                            // control={form.control}
                                                            label="Sequence"
                                                            placeholder="Enter your Sequence"
                                                            type="number"
                                                            value={(wData as IWisdom)?.sequence || ''}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomDropdown
                                                            // control={form.control}
                                                            label="Tags"
                                                            name="tags"
                                                            placeholder="Select WisdomList Tag"
                                                            value={(wData as IWisdom)?.tags?._id}
                                                            defaultValue={(wData as IWisdom)?.tags?._id || ""}
                                                            data={tagsList}
                                                            onChange={(value) => handleInputChange({ target: { name: 'tags', value: value.value } })}
                                                        />
                                                        <CustomDropdown
                                                            // control={form.control}
                                                            label="Category"
                                                            name="categories"
                                                            placeholder="Select WisdomList Category"
                                                            value={(wData as IWisdom)?.categories?._id}
                                                            defaultValue={(wData as IWisdom)?.categories?._id || ""}
                                                            data={categoryList}
                                                            onChange={(value) => handleInputChange({ target: { name: "categories", value: value.value } })}
                                                        />

                                                        {/* <CustomMultiSelectDropDown
                                                            label="Categories"
                                                            name="multiSelect"
                                                            placeholder="Choose your options"
                                                            value="1" // Example of selected values
                                                            data={[
                                                                { label: "Option 1", value: "1" },
                                                                { label: "Option 2", value: "2" },
                                                                { label: "Option 3", value: "3" },
                                                            ]}
                                                            onChange={(selectedValues) => console.log(selectedValues)}
                                                        /> */}
                                                        <CustomDropdown
                                                            // control={form.control}
                                                            label="Prefer Language"
                                                            name="prefer_language"
                                                            placeholder="Select Prefered Language"
                                                            value={(wData as IWisdom)?.prefered_language}
                                                            defaultValue={(wData as IWisdom)?.prefered_language || ''}
                                                            data={languageData}
                                                            onChange={(value) => handleInputChange({ target: { name: "prefered_language", value: value.value } })}
                                                        />

                                                        <CustomDropdown
                                                            // control={form.control}
                                                            label="Content Type"
                                                            name="content_type"
                                                            placeholder="Select Content Type"
                                                            value={(wData as IWisdom)?.content_type}
                                                            defaultValue={(wData as IWisdom)?.content_type || ''}
                                                            data={[{ _id: "general", name: "General" }, { _id: "quotes", name: "Quotes" }, { _id: "prayer", name: "Prayer" }, { _id: "jaago", name: "Jaago" }]}
                                                            onChange={(value) => handleInputChange({ target: { name: "content_type", value: value.value } })}
                                                        />

                                                        {((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") &&
                                                            <div className="space-y-1">
                                                                {/* <Label htmlFor="web.description.en">Select Content Type is General/Prayer</Label> */}
                                                                <div className="space-y-1 my-5">
                                                                    <CustomDropdown
                                                                        // control={form.control}
                                                                        label="Prefer Content"
                                                                        name="prefer_content"
                                                                        placeholder="Select prefer Content"
                                                                        value={(wData as IWisdom)?.prefered_content_type}
                                                                        defaultValue={(wData as IWisdom)?.prefered_content_type || ''}
                                                                        data={[{ _id: "article", name: "Article" }, { _id: "audio", name: "Audio" }, { _id: "video", name: "Video" }]}
                                                                        onChange={(value) => handleInputChange({ target: { name: "prefered_content_type", value: value.value } })}
                                                                    />
                                                                </div>
                                                                <div className="flex items-center justify-around my-5 space-x-6">
                                                                    {contentSubType.map((type: string) => (
                                                                        <div key={type} className="flex items-center space-x-2">
                                                                            <FormLabel>{type.toUpperCase()}</FormLabel>
                                                                            <Checkbox
                                                                                checked={(wData as IWisdom)?.general_prayer_content_type?.[type] || false}
                                                                                onCheckedChange={
                                                                                    (checked: boolean) =>
                                                                                        handleInputChange({ target: { name: `general_prayer_content_type.${type}`, type: "checkbox", checked: checked } }) // Pass correct type
                                                                                }
                                                                            />
                                                                        </div>
                                                                    ))}
                                                                </div>


                                                                <div className="space-y-1">
                                                                    <div className="flex  py-4 items-center space-x-6">
                                                                        <Label htmlFor="web.description.en">Google Speech</Label>
                                                                        <Switch checked={(wData as IWisdom)?.google_speech || false} onCheckedChange={(checked: any) =>
                                                                            handleInputChange({
                                                                                target: {
                                                                                    type: 'checkbox',
                                                                                    name: 'google_speech',
                                                                                    checked,
                                                                                },
                                                                            })
                                                                        } />
                                                                    </div>
                                                                </div>
                                                                {(wData as IWisdom)?.general_prayer_content_type?.audio && <div className="space-y-1">
                                                                    <FormItem className="space-y-3">
                                                                        <FormLabel>Audio Banner Image</FormLabel>
                                                                        <FileUploader
                                                                            value={audioBannerImage ? [audioBannerImage] : []}
                                                                            onValueChange={(newFiles: any) => {
                                                                                setAudioBannerImage(newFiles[0] || null);
                                                                                handleInputChange({ target: { name: 'general_prayer_content.audio.banner_image', type: "file", files: newFiles } });
                                                                            }}
                                                                            accept={{ 'image/*': [] }}
                                                                            maxSize={1024 * 1024 * 2}
                                                                        /> <>
                                                                            {typeof (wData as IWisdom)?.general_prayer_content?.audio?.banner_image === "string" && (<>
                                                                                <div className="max-h-48 space-y-4">
                                                                                    <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.audio?.banner_image} />
                                                                                </div>
                                                                            </>)}
                                                                        </>
                                                                    </FormItem>
                                                                    <FormItem className="space-y-3">
                                                                        <FormLabel>Audio Thumbnail Image</FormLabel>
                                                                        <FileUploader
                                                                            value={audioThumbnailImage ? [audioThumbnailImage] : []}
                                                                            onValueChange={(newFiles: any) => {
                                                                                setAudioThumbnailImage(newFiles[0] || null);
                                                                                handleInputChange({ target: { name: 'general_prayer_content.audio.thumbnail_image', type: "file", files: newFiles } });
                                                                            }}
                                                                            accept={{ 'image/*': [] }}
                                                                            maxSize={1024 * 1024 * 2}
                                                                        /> <>
                                                                            {typeof (wData as IWisdom)?.general_prayer_content?.audio?.thumbnail_image === "string" && (<>
                                                                                <div className="max-h-48 space-y-4">
                                                                                    <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.audio?.thumbnail_image} />
                                                                                </div>
                                                                            </>)}
                                                                        </>
                                                                    </FormItem>
                                                                    <FormItem className="space-y-3">
                                                                        <FormLabel>Audio File</FormLabel>
                                                                        <FileUploader
                                                                            value={audioFile ? [audioFile] : []}
                                                                            onValueChange={(newFiles: any) => {
                                                                                setAudioFile(newFiles[0] || null);
                                                                                handleInputChange({ target: { name: 'general_prayer_content.audio.audiofile', type: "file", files: newFiles } });
                                                                            }}
                                                                            accept={{ 'image/*': [] }}
                                                                            maxSize={1024 * 1024 * 2}
                                                                        /> <>
                                                                            {typeof (wData as IWisdom)?.general_prayer_content?.audio?.audiofile === "string" && (<>
                                                                                <div className="max-h-48 space-y-4">
                                                                                    <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.audio?.audiofile} />
                                                                                </div>
                                                                            </>)}
                                                                        </>
                                                                    </FormItem>
                                                                </div>}
                                                                {(wData as IWisdom)?.general_prayer_content_type?.video && <div className="space-y-1">
                                                                    <div className="space-y-1">
                                                                        <FormItem className="space-y-3">
                                                                            <FormLabel>Video Banner Image</FormLabel>
                                                                            <FileUploader
                                                                                value={videoBannerImage ? [videoBannerImage] : []}
                                                                                onValueChange={(newFiles: any) => {
                                                                                    setVideoBannerImage(newFiles[0] || null);
                                                                                    handleInputChange({ target: { name: 'general_prayer_content.video.banner_image', type: "file", files: newFiles } });
                                                                                }}
                                                                                accept={{ 'image/*': [] }}
                                                                                maxSize={1024 * 1024 * 2}
                                                                            /> <>
                                                                                {typeof (wData as IWisdom)?.general_prayer_content?.video?.banner_image === "string" && (<>
                                                                                    <div className="max-h-48 space-y-4">
                                                                                        <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.video?.banner_image} />
                                                                                    </div>
                                                                                </>)}
                                                                            </>
                                                                        </FormItem>
                                                                        <FormItem className="space-y-3">
                                                                            <FormLabel>Video Thumbnail Image</FormLabel>
                                                                            <FileUploader
                                                                                value={videoThumbnailImage ? [videoThumbnailImage] : []}
                                                                                onValueChange={(newFiles: any) => {
                                                                                    setVideoThumbnailImage(newFiles[0] || null);
                                                                                    handleInputChange({ target: { name: 'general_prayer_content.video.thumbnail_image', type: "file", files: newFiles } });
                                                                                }}
                                                                                accept={{ 'image/*': [] }}
                                                                                maxSize={1024 * 1024 * 2}
                                                                            /> <>
                                                                                {typeof (wData as IWisdom)?.general_prayer_content?.video?.thumbnail_image === "string" && (<>
                                                                                    <div className="max-h-48 space-y-4">
                                                                                        <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.article?.thumbnail_image} />
                                                                                    </div>
                                                                                </>)}
                                                                            </>
                                                                        </FormItem>
                                                                        <div className='space-y-3 my-3'>
                                                                            <CustomTextField
                                                                                name="general_prayer_content.video.video_link"
                                                                                // control={form.control}
                                                                                label="Video Link"
                                                                                placeholder="Enter the Video Link"
                                                                                value={(wData as IWisdom)?.general_prayer_content?.video?.video_link || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>}
                                                                {(wData as IWisdom)?.general_prayer_content_type?.article &&
                                                                    <div className="space-y-1">
                                                                        <FormItem className="space-y-3">
                                                                            <FormLabel>Article Banner Image</FormLabel>
                                                                            <FileUploader
                                                                                value={articleBannerImage ? [articleBannerImage] : []}
                                                                                onValueChange={(newFiles: any) => {
                                                                                    setArticleBannerImage(newFiles[0] || null);
                                                                                    handleInputChange({ target: { name: 'general_prayer_content.article.banner_image', type: "file", files: newFiles } });
                                                                                }}
                                                                                accept={{ 'image/*': [] }}
                                                                                maxSize={1024 * 1024 * 2}
                                                                            /> <>
                                                                                {typeof (wData as IWisdom)?.general_prayer_content?.article?.banner_image === "string" && (<>
                                                                                    <div className="max-h-48 space-y-4">
                                                                                        <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.article?.banner_image} />
                                                                                    </div>
                                                                                </>)}
                                                                            </>
                                                                        </FormItem>
                                                                        <FormItem className="space-y-3">
                                                                            <FormLabel>Article Thumbnail Image</FormLabel>
                                                                            <FileUploader
                                                                                value={articleThumbnailImage ? [articleThumbnailImage] : []}
                                                                                onValueChange={(newFiles: any) => {
                                                                                    setArticleThumbnailImage(newFiles[0] || null);
                                                                                    handleInputChange({ target: { name: 'general_prayer_content.article.thumbnail_image', type: "file", files: newFiles } });
                                                                                }}
                                                                                accept={{ 'image/*': [] }}
                                                                                maxSize={1024 * 1024 * 2}
                                                                            /> <>
                                                                                {typeof (wData as IWisdom)?.general_prayer_content?.article?.thumbnail_image === "string" && (<>
                                                                                    <div className="max-h-48 space-y-4">
                                                                                        <FileViewCard existingImageURL={(wData as IWisdom)?.general_prayer_content?.article?.thumbnail_image} />
                                                                                    </div>
                                                                                </>)}
                                                                            </>
                                                                        </FormItem>
                                                                    </div>
                                                                }
                                                            </div>}

                                                        {(wData as IWisdom)?.content_type === "jaago" && <div className="space-y-1">
                                                            <Label htmlFor="web.description.en">Content Type is Jagoo</Label>
                                                            <div className="space-y-1">
                                                                <FormItem className="space-y-3">
                                                                    <FormLabel>Jaago Banner Image</FormLabel>
                                                                    <FileUploader
                                                                        value={jaagoBannerImage ? [jaagoBannerImage] : []}
                                                                        onValueChange={(newFiles: any) => {
                                                                            setJaagoBannerImage(newFiles[0] || null);
                                                                            handleInputChange({ target: { name: 'jaago_content.banner_image', type: "file", files: newFiles } });
                                                                        }}
                                                                        accept={{ 'image/*': [] }}
                                                                        maxSize={1024 * 1024 * 2}
                                                                    /> <>
                                                                        {typeof (wData as IWisdom)?.jaago_content?.banner_image === "string" && (<>
                                                                            <div className="max-h-48 space-y-4">
                                                                                <FileViewCard existingImageURL={(wData as IWisdom)?.jaago_content?.banner_image} />
                                                                            </div>
                                                                        </>)}
                                                                    </>
                                                                </FormItem>
                                                                <FormItem className="space-y-3">
                                                                    <FormLabel>Jaago Thumbnail Image</FormLabel>
                                                                    <FileUploader
                                                                        value={jaagoThumbnailImage ? [jaagoThumbnailImage] : []}
                                                                        onValueChange={(newFiles: any) => {
                                                                            setJaagoThumbnailImage(newFiles[0] || null);
                                                                            handleInputChange({ target: { name: 'jaago_content.thumbnail_image', type: "file", files: newFiles } });
                                                                        }}
                                                                        accept={{ 'image/*': [] }}
                                                                        maxSize={1024 * 1024 * 2}
                                                                    /> <>
                                                                        {typeof (wData as IWisdom)?.jaago_content?.thumbnail_image === "string" && (<>
                                                                            <div className="max-h-48 space-y-4">
                                                                                <FileViewCard existingImageURL={(wData as IWisdom)?.jaago_content?.thumbnail_image} />
                                                                            </div>
                                                                        </>)}
                                                                    </>
                                                                </FormItem>
                                                                <div className='space-y-3 my-3'>
                                                                    <CustomTextField
                                                                        name="general_prayer_content.video.video_link"
                                                                        // control={form.control}
                                                                        label="Jaago Link URL"
                                                                        placeholder="Enter the your Jaago URL Link"
                                                                        value={(wData as IWisdom)?.jaago_content?.jaago_link || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>}

                                                        <CustomTextField
                                                            name="metaTitle"
                                                            // control={form.control}
                                                            label="Meta Title"
                                                            placeholder="Enter your Meta Title"
                                                            value={(wData as IWisdom)?.metaTitle}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaDescription"
                                                            // control={form.control}
                                                            label="Meta Description"
                                                            placeholder="Enter your Meta Description"
                                                            value={(wData as IWisdom)?.metaDescription}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaKeywords"
                                                            // control={form.control}
                                                            label="Meta keywords"
                                                            placeholder="Enter your Meta Keywords"
                                                            value={(wData as IWisdom)?.metaKeywords || ''}
                                                            onChange={handleInputChange}
                                                        />

                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Banner Image</FormLabel>
                                                            <FileUploader
                                                                value={bannerImage ? [bannerImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setBannerImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'banner_image', type: "file", files: newFiles } });
                                                                }}
                                                                accept={{ 'image/*': [] }}
                                                                maxSize={1024 * 1024 * 2}
                                                            /> <>
                                                                {typeof (wData as IWisdom)?.banner_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard existingImageURL={(wData as IWisdom)?.banner_image} />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem>
                                                        {/* <FormItem className="space-y-3">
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
                                                             <>
                                                                {typeof (wData as IWisdom)?.logo_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard
                                                                            existingImageURL={(wData as IWisdom)?.logo_image }
                                                                        />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem> */}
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
                                                            <>
                                                                {typeof (wData as IWisdom)?.thumbnail_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileCard
                                                                            existingImageURL={(wData as IWisdom)?.thumbnail_image}
                                                                        />
                                                                    </div>
                                                                </>)}
                                                            </>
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
                                                <CardTitle>WISDOM LIST WEB STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(wData as IWisdom)?.web?.active}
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
                                                    {/* if contentType is Prayer/General Article is Checked */}
                                                    <>
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.article) && <> <CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Article is Checked</h1>
                                                            <CardTitle>WEB-ENGLISH</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_article.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_article?.title?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_article.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_article?.shortDescription?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_article.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_article?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_article.description.en", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Audio is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.audio) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Audio is Checked</h1>
                                                            <CardTitle>WEB-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_audio.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_audio?.title?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_audio.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_audio?.shortDescription?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_audio.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_audio?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_audio.description.en", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Video is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.video) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Video is Checked</h1>
                                                            <CardTitle>WEB-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_video.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_video?.title?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_video.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_video?.shortDescription?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_video.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_video?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_video.description.en", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent></>}

                                                        {/* if contentType is Quotes */}
                                                        {(wData as IWisdom)?.content_type === "quotes" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Quotes</h1>
                                                            <CardTitle>WEB-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">By</Label>
                                                                    <Input
                                                                        name="web.quotes.by.en"
                                                                        placeholder="Enter Name as Quotes By"
                                                                        value={(wData as IWisdom)?.web?.quotes?.by?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.quotes.quote.en">Quotes</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.quotes?.quote?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.quotes.quote.en", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent>
                                                        </>}

                                                        {/* if contentType is Jaago */}
                                                        {(wData as IWisdom)?.content_type === "jaago" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Jaago</h1>
                                                            <CardTitle>WEB-ENGLISH</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.jaago.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.jaago?.title?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.jaago.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.jaago?.shortDescription?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                {/* <div className="space-y-1">
                                                            <Label htmlFor="web.description.en">Description</Label>
                                                            <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.description.en", value: value, type: "text" } })} />
                                                        </div> */}
                                                            </CardContent></>}


                                                        {(wData as IWisdom)?.content_type === undefined && <>
                                                            <h1 className='text-center m-5 p-5 text-bold'>Select the Content Type First To Fill the Content Details</h1></>}
                                                    </>
                                                </TabsContent>

                                                {/* Hindi Content */}
                                                <TabsContent value="Hindi">
                                                    {/* if contentType is Prayer/General Article is Checked */}
                                                    <>
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.article) && <> <CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Article is Checked</h1>
                                                            <CardTitle>WEB-HINDI</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_article.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_article?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_article.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_article?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_article.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_article?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_article.description.hi", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Audio is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.audio) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Audio is Checked</h1>
                                                            <CardTitle>WEB-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_audio.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_audio?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_audio.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_audio?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_audio.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_audio?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_audio.description.hi", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Video is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.video) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Video is Checked</h1>
                                                            <CardTitle>WEB-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.general_prayer_video.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.general_prayer_video?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.general_prayer_video.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.general_prayer_video?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.general_prayer_video.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.general_prayer_video?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "web.general_prayer_video.description.hi", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent></>}

                                                        {/* if contentType is Quotes */}
                                                        {(wData as IWisdom)?.content_type === "quotes" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Quotes</h1>
                                                            <CardTitle>WEB-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">By</Label>
                                                                    <Input
                                                                        name="web.quotes.by.hi"
                                                                        placeholder="Enter Name as Quotes By"
                                                                        value={(wData as IWisdom)?.web?.quotes?.by?.hi}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="web.quotes.quote.hi">Quotes</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.quotes?.quote?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "web.quotes.quote.hi", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent>
                                                        </>}

                                                        {/* if contentType is Jaago */}
                                                        {(wData as IWisdom)?.content_type === "jaago" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Jaago</h1>
                                                            <CardTitle>WEB-HINDI</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="web.jaago.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.web?.jaago?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="web.jaago.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.web?.jaago?.shortDescription?.hi}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                {/* <div className="space-y-1">
                                                            <Label htmlFor="web.description.en">Description</Label>
                                                            <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.description.en", value: value, type: "text" } })} />
                                                        </div> */}
                                                            </CardContent></>}


                                                        {(wData as IWisdom)?.content_type === undefined && <>
                                                            <h1 className='text-center m-5 p-5 text-bold'>Select the Content Type First To Fill the Content Details</h1></>}
                                                    </>
                                                </TabsContent>
                                            </Tabs>
                                        </Card>
                                    </TabsContent>

                                    {/* App Tab Content */}
                                    <TabsContent value="app">
                                        <Card>
                                            <CardHeader className='flex justify-center gap-5 flex-row items-center'>
                                                <CardTitle className=''>WISDOM LIST APP STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(wData as IWisdom)?.app?.active}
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
                                                    {/* if contentType is Prayer/General Article is Checked */}
                                                    <>
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.article) && <> <CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Article is Checked</h1>
                                                            <CardTitle>APP-ENGLISH</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_article.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_article?.title?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_article.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_article?.shortDescription?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_article.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_article?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_article.description.en", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Audio is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.audio) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Audio is Checked</h1>
                                                            <CardTitle>APP-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_audio.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_audio?.title?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_audio.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_audio?.shortDescription?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_audio.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_audio?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_audio.description.en", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Video is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.video) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Video is Checked</h1>
                                                            <CardTitle>APP-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_video.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_video?.title?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_video.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_video?.shortDescription?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_video.description.en">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_video?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_video.description.en", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent></>}

                                                        {/* if contentType is Quotes */}
                                                        {(wData as IWisdom)?.content_type === "quotes" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Quotes</h1>
                                                            <CardTitle>APP-ENGLISH</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">By</Label>
                                                                    <Input
                                                                        name="app.quotes.by.en"
                                                                        placeholder="Enter Name as Quotes By"
                                                                        value={(wData as IWisdom)?.app?.quotes?.by?.en}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.quotes.quote.en">Quotes</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.quotes?.quote?.en || ""} onChange={(value) => handleInputChange({ target: { name: "app.quotes.quote.en", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent>
                                                        </>}

                                                        {/* if contentType is Jaago */}
                                                        {(wData as IWisdom)?.content_type === "jaago" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Jaago</h1>
                                                            <CardTitle>APP-ENGLISH</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.jaago.title.en"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.jaago?.title?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.jaago.shortDescription.en"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.jaago?.shortDescription?.en || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                {/* <div className="space-y-1">
                                                            <Label htmlFor="web.description.en">Description</Label>
                                                            <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.description.en", value: value, type: "text" } })} />
                                                        </div> */}
                                                            </CardContent></>}


                                                        {(wData as IWisdom)?.content_type === undefined && <>
                                                            <h1 className='text-center m-5 p-5 text-bold'>Select the Content Type First To Fill the Content Details</h1></>}
                                                    </>
                                                </TabsContent>

                                                {/* Hindi Content */}
                                                <TabsContent value="Hindi">
                                                    {/* if contentType is Prayer/General Article is Checked */}
                                                    <>
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.article) && <> <CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Article is Checked</h1>
                                                            <CardTitle>APP-HINDI</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_article.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_article?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_article.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_article?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_article.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_article?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_article.description.hi", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Audio is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.audio) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Audio is Checked</h1>
                                                            <CardTitle>APP-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_audio.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_audio?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_audio.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_audio?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_audio.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_audio?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_audio.description.hi", value: value, type: "text" } })} />
                                                                </div>



                                                            </CardContent></>}

                                                        {/* if contentType is Prayer/General Video is Checked */}
                                                        {(((wData as IWisdom)?.content_type === "general" || (wData as IWisdom)?.content_type === "prayer") && (wData as IWisdom)?.general_prayer_content_type?.video) && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type General/Prayer and Video is Checked</h1>
                                                            <CardTitle>APP-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.general_prayer_video.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.general_prayer_video?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.general_prayer_video.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.general_prayer_video?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.general_prayer_video.description.hi">Description</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.general_prayer_video?.description?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "app.general_prayer_video.description.hi", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent></>}

                                                        {/* if contentType is Quotes */}
                                                        {(wData as IWisdom)?.content_type === "quotes" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Quotes</h1>
                                                            <CardTitle>APP-HINDI</CardTitle>
                                                        </CardHeader>
                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">By</Label>
                                                                    <Input
                                                                        name="app.quotes.by.hi"
                                                                        placeholder="Enter Name as Quotes By"
                                                                        value={(wData as IWisdom)?.app?.quotes?.by?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="app.quotes.quote.hi">Quotes</Label>
                                                                    <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.app?.quotes?.quote?.hi || ""} onChange={(value) => handleInputChange({ target: { name: "app.quotes.quote.hi", value: value, type: "text" } })} />
                                                                </div>
                                                            </CardContent>
                                                        </>}

                                                        {/* if contentType is Jaago */}
                                                        {(wData as IWisdom)?.content_type === "jaago" && <><CardHeader className='flex justify-between flex-row items-center'>
                                                            <h1>Content Type Jaago</h1>
                                                            <CardTitle>APP-HINDI</CardTitle>
                                                        </CardHeader>

                                                            <CardContent className="space-y-2">
                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Title</Label>
                                                                    <Input
                                                                        name="app.jaago.title.hi"
                                                                        placeholder="Enter your Title"
                                                                        value={(wData as IWisdom)?.app?.jaago?.title?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>

                                                                <div className="space-y-1">
                                                                    <Label htmlFor="name">Short Description</Label>
                                                                    <Input
                                                                        name="app.jaago.shortDescription.hi"
                                                                        placeholder="Enter your Short Description"
                                                                        // aria-controls={form.control}
                                                                        value={(wData as IWisdom)?.app?.jaago?.shortDescription?.hi || ''}
                                                                        onChange={handleInputChange}
                                                                    />
                                                                </div>
                                                                {/* <div className="space-y-1">
                                                            <Label htmlFor="web.description.en">Description</Label>
                                                            <ReactQuill theme="snow" modules={ReactQuillModuels} value={(wData as IWisdom)?.web?.description?.en || ""} onChange={(value) => handleInputChange({ target: { name: "web.description.en", value: value, type: "text" } })} />
                                                        </div> */}
                                                            </CardContent></>}


                                                        {(wData as IWisdom)?.content_type === undefined && <>
                                                            <h1 className='text-center m-5 p-5 text-bold'>Select the Content Type First To Fill the Content Details</h1></>}
                                                    </>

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
