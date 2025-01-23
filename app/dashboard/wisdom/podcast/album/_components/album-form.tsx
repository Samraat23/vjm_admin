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
import { addEditWisdomPodcastAlbumList, fetchSingleWisdomPodcastAlbum, fetchWisdomCategoryList, IWisdomPodcastAlbum, updateWisdomPodcastAlbumData } from '@/redux/slices/wisdomSlice';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';


export default function PodcastAlbumForm() {
    const params = useSearchParams();
    const entityId = params.get('id');
    const dispatch = useAppDispatch();
    const router = useRouter();
    const { singleWisdomPodastAlbumState: { loading, data: cData = [] }, wisdomCategoryList: {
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
    const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(null);
    const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
    const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);
    const [trailerThumbnailImage, setTrailerThumbnailImage] = React.useState<File | null>(null);


    // Code for the Multiple Selection on Search For Category DropDown
    const [categoryQuery, setCategoryQuery] = React.useState<string>("");
    // Debounced function for searching categories
    const debouncedSearchCategory = React.useCallback(
        debounce((query) => {
            if (query) {
                dispatch(fetchWisdomCategoryList({ field: "name", keyword: query }));
            }
        }, 800),
        [dispatch]
    );
    // Handle search input change
    const handleSearchCategory = (inputValue: string) => {
        setCategoryQuery(inputValue);
        debouncedSearchCategory(inputValue);
    };


    // Code for the Multiple Selection on Search For Tags DropDown
    const [tagQuery, setTagQuery] = React.useState<string>("");
    // Debounced function for searching Tags
    const debouncedSearchTags = React.useCallback(
        debounce((query) => {
            if (query) {
                dispatch(fetchTagList({ field: "name", keyword: query }));
            }
        }, 800),
        [dispatch]
    );
    // Handle search input change
    const handleSearchTag = (inputValue: string) => {
        setTagQuery(inputValue);
        debouncedSearchTags(inputValue);
    };


    const form = useForm();


    useEffect(() => {
        const title = (cData as IWisdomPodcastAlbum)?.title;
        if (title) {
            const generatedSlug = slugify(title, {
                lower: true,
                strict: true,
                trim: true,
            });
            dispatch(updateWisdomPodcastAlbumData({ ['slug']: generatedSlug }));
        }
    }, [(cData as IWisdomPodcastAlbum)?.title]);


    useEffect(() => {
        if (entityId) {
            dispatch(fetchSingleWisdomPodcastAlbum(entityId))
        }
    }, [entityId])


    console.log("The cData value is:", cData);

    const handleInputChange = (e: any) => {
        const { name, value, type, files, checked } = e.target;
        dispatch(
            updateWisdomPodcastAlbumData({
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
        const requiredFields: (keyof IWisdomPodcastAlbum)[] = ["title", "slug"];

        const missingFields = requiredFields.filter(
            (field) => !(cData as IWisdomPodcastAlbum)?.[field]
        );

        if (missingFields.length > 0) {
            const fieldLabels: { [key in keyof IWisdomPodcastAlbum]?: string } = {
                title: "Title",
                slug: "Slug",
            };

            const missingFieldLabels = missingFields.map((field) => fieldLabels[field] || field);
            toast.error(`Please fill the required fields: ${missingFieldLabels.join(", ")}`);
            return;
        }

        try {
            dispatch(addEditWisdomPodcastAlbumList(entityId || null)).then((response: any) => {
                console.log("The response value is:", response)
                if (!response?.error) {
                    router.push('/dashboard/wisdom/podcast/album');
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
                        Wisdom Podcast Album List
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
                                                            placeholder="Enter Your Wisdom Podcast Album Title"
                                                            value={(cData as IWisdomPodcastAlbum)?.title}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            required={true}
                                                            name="slug"
                                                            // control={form.control}
                                                            label="Slug"
                                                            placeholder="Enter your Slug"
                                                            value={(cData as IWisdomPodcastAlbum)?.slug}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            required={true}
                                                            name="shortDescription"
                                                            // control={form.control}
                                                            label="Short Description"
                                                            placeholder="Enter Your Wisdom Podcast Album List"
                                                            value={(cData as IWisdomPodcastAlbum)?.shortDescription}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomReactSelect
                                                            options={tagQuery ? tagsList : []}
                                                            isMulti
                                                            label='Tags'
                                                            getOptionLabel={(option) => option.name}
                                                            getOptionValue={(option) => option._id}
                                                            placeholder="Select Tags For Wisdom List"
                                                            onInputChange={handleSearchTag}
                                                            onChange={(e: any) => handleInputChange({ target: { name: "tags", value: e } })}
                                                            value={((cData as IWisdomPodcastAlbum)?.tags || [])}
                                                        />
                                                        <CustomReactSelect
                                                            options={categoryQuery ? categoryList : []}
                                                            isMulti
                                                            label='Category'
                                                            getOptionLabel={(option) => option.name}
                                                            getOptionValue={(option) => option._id}
                                                            placeholder="Select Wisdom Category"
                                                            onInputChange={handleSearchCategory}
                                                            onChange={(e: any) => handleInputChange({ target: { name: "categories", value: e } })}
                                                            value={((cData as IWisdomPodcastAlbum)?.categories || [])}
                                                        />
                                                        <CustomTextField
                                                            name="sequence"
                                                            // control={form.control}
                                                            label="Sequence"
                                                            placeholder="Enter your Sequence"
                                                            type="number"
                                                            value={(cData as IWisdomPodcastAlbum)?.sequence || ''}
                                                            onChange={handleInputChange}
                                                        />

                                                        <Card>
                                                            <CardHeader className='flex justify-center gap-5 flex-row items-center'>
                                                                <CardTitle>WISDOM PODCAST TRAILER DETAILS</CardTitle>

                                                            </CardHeader>
                                                            <div className='p-6 pt-0 space-y-2 '>
                                                                <CustomTextField
                                                                    name="trailer.trailer_link"
                                                                    label='Trailer Link'
                                                                    type="text"
                                                                    value={(cData as IWisdomPodcastAlbum)?.trailer?.trailer_link || ''}
                                                                    onChange={handleInputChange}
                                                                />
                                                            </div>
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
                                                                        <CardTitle>TRAILER-ENGLISH</CardTitle>
                                                                    </CardHeader>

                                                                    <CardContent className="space-y-2">
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">Title</Label>
                                                                            <Input
                                                                                name="trailer.title.en"
                                                                                placeholder="Enter your Title"
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.title?.en || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">By</Label>
                                                                            <Input
                                                                                name="trailer.by.en"
                                                                                placeholder="Enter Podcast Album is By Name"
                                                                                // aria-controls={form.control}
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.by?.en || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">Duration</Label>
                                                                            <Input
                                                                                name="trailer.trailerDuration.en"
                                                                                placeholder="Enter Podcast Trailer Duration Time"
                                                                                // aria-controls={form.control}
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.trailerDuration?.en || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                    </CardContent>
                                                                </TabsContent>

                                                                {/* Hindi Content */}
                                                                <TabsContent value="Hindi">
                                                                    <CardHeader className='flex justify-between flex-row items-center'>
                                                                        <CardTitle>TRAILER-HINDI</CardTitle>
                                                                    </CardHeader>

                                                                    {/* Hindi Form */}
                                                                    <CardContent className="space-y-2">
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">Title</Label>
                                                                            <Input
                                                                                name="trailer.title.hi"
                                                                                placeholder="Enter your Title"
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.title?.hi || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">By</Label>
                                                                            <Input
                                                                                name="trailer.by.hi"
                                                                                placeholder="Enter Podcast Album is By Name"
                                                                                // aria-controls={form.control}
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.by?.hi || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                        <div className="space-y-1">
                                                                            <Label htmlFor="name">Duration</Label>
                                                                            <Input
                                                                                name="trailer.trailerDuration.hi"
                                                                                placeholder="Enter Podcast Trailer Duration Time"
                                                                                // aria-controls={form.control}
                                                                                value={(cData as IWisdomPodcastAlbum)?.trailer?.trailerDuration?.hi || ''}
                                                                                onChange={handleInputChange}
                                                                            />
                                                                        </div>
                                                                    </CardContent>


                                                                </TabsContent>
                                                            </Tabs>
                                                        </Card>

                                                        <CustomTextField
                                                            name="metaTitle"
                                                            // control={form.control}
                                                            label="Meta Title"
                                                            placeholder="Enter your Meta Title"
                                                            value={(cData as IWisdomPodcastAlbum)?.metaTitle}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaDescription"
                                                            // control={form.control}
                                                            label="Meta Description"
                                                            placeholder="Enter your Meta Description"
                                                            value={(cData as IWisdomPodcastAlbum)?.metaDescription}
                                                            onChange={handleInputChange}
                                                        />
                                                        <CustomTextField
                                                            name="metaKeywords"
                                                            // control={form.control}
                                                            label="Meta keywords"
                                                            placeholder="Enter your Meta Keywords"
                                                            value={(cData as IWisdomPodcastAlbum)?.metaKeywords || ''}
                                                            onChange={handleInputChange}
                                                        />

                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Trailer Thumbnail Image</FormLabel>
                                                            <FileUploader
                                                                value={trailerThumbnailImage ? [trailerThumbnailImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setTrailerThumbnailImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'trailer_thumbnail_image', type: "file", files: newFiles } });
                                                                }}
                                                                accept={{ 'image/*': [] }}
                                                                maxSize={1024 * 1024 * 2}
                                                            /> <>
                                                                {typeof (cData as IWisdomPodcastAlbum)?.trailer_thumbnail_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard existingImageURL={(cData as IWisdomPodcastAlbum)?.trailer_thumbnail_image} />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem>

                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Desktop Banner Image</FormLabel>
                                                            <FileUploader
                                                                value={deskBannerImage ? [deskBannerImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setDeskBannerImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'desk_banner_image', type: "file", files: newFiles } });
                                                                }}
                                                                accept={{ 'image/*': [] }}
                                                                maxSize={1024 * 1024 * 2}
                                                            /> <>
                                                                {typeof (cData as IWisdomPodcastAlbum)?.desk_banner_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard existingImageURL={(cData as IWisdomPodcastAlbum)?.desk_banner_image} />
                                                                    </div>
                                                                </>)}
                                                            </>
                                                        </FormItem>
                                                        <FormItem className="space-y-3">
                                                            <FormLabel>Mobile Banner Image (WEBSITE)</FormLabel>
                                                            <FileUploader
                                                                value={mobBannerImage ? [mobBannerImage] : []}
                                                                onValueChange={(newFiles: any) => {
                                                                    setMobBannerImage(newFiles[0] || null);
                                                                    handleInputChange({ target: { name: 'mob_banner_image', type: 'file', files: newFiles } });
                                                                }}
                                                                // onUpload={handleInputChange}
                                                                accept={{ 'image/*': [] }}
                                                                // maxFiles={2}
                                                                maxSize={1024 * 1024 * 2}
                                                            // multiple
                                                            />
                                                            <>
                                                                {typeof (cData as IWisdomPodcastAlbum)?.mob_banner_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileViewCard
                                                                            existingImageURL={(cData as IWisdomPodcastAlbum)?.mob_banner_image}
                                                                        />
                                                                    </div>
                                                                </>)}
                                                            </>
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
                                                            <>
                                                                {typeof (cData as IWisdomPodcastAlbum)?.thumbnail_image === "string" && (<>
                                                                    <div className="max-h-48 space-y-4">
                                                                        <FileCard
                                                                            existingImageURL={(cData as IWisdomPodcastAlbum)?.thumbnail_image}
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
                                                <CardTitle>WISDOM PODCAST ALBUM LIST WEB STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(cData as IWisdomPodcastAlbum)?.web?.active}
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
                                                            checked={(cData as IWisdomPodcastAlbum)?.web?.active}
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
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.title?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="web.shortDescription.en"
                                                                placeholder="Enter your Short Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.shortDescription?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <CustomTextEditor
                                                                name="web.description.en"
                                                                label="Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.description?.en || ""}
                                                                onChange={(value) => handleInputChange({ target: { name: "web.description.en", value: value, type: "text" } })}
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
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.title?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="web.shortDescription.hi"
                                                                placeholder="Enter your Short Description"
                                                                // aria-controls={form.control}
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.shortDescription?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <CustomTextEditor
                                                                name="web.description.hi"
                                                                label="Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.web?.description?.hi || ""}
                                                                onChange={(value) => handleInputChange({ target: { name: "web.description.hi", value: value, type: "text" } })}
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
                                                <CardTitle className=''>WISDOM PODCAST ALBUM LIST APP STATUS</CardTitle>
                                                <Switch
                                                    className='!m-0'
                                                    checked={(cData as IWisdomPodcastAlbum)?.app?.active}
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
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.title?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="app.shortDescription.en"
                                                                placeholder="Enter your Short Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.shortDescription?.en}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <CustomTextEditor
                                                                name="app.description.en"
                                                                label="Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.description?.en || ""}
                                                                onChange={(value) => handleInputChange({ target: { name: "app.description.en", value: value, type: "text" } })}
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
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.title?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>

                                                        <div className="space-y-1">
                                                            <Label htmlFor="name">Short Description</Label>
                                                            <Input
                                                                name="app.shortDescription.hi"
                                                                placeholder="Enter your Short Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.shortDescription?.hi}
                                                                onChange={handleInputChange}
                                                            />
                                                        </div>
                                                        <div className="space-y-1">
                                                            <CustomTextEditor
                                                                name="app.description.hi"
                                                                label="Description"
                                                                value={(cData as IWisdomPodcastAlbum)?.app?.description?.hi || ""}
                                                                onChange={(value) => handleInputChange({ target: { name: "app.description.hi", value: value, type: "text" } })}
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
