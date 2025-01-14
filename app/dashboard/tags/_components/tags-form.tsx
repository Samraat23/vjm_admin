'use client';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import PageContainer from '@/components/layout/page-container';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';

import { useRouter, useSearchParams } from 'next/navigation';

import { toast } from 'sonner';
import { addEditTag, fetchSingleTag, ITag, updateTagData } from '@/redux/slices/tagsSlice';
import slugify from 'slugify';

export default function TagForm() {
    const params = useSearchParams();
    const entityId = params.get('id');
    const dispatch = useAppDispatch();
    const router = useRouter();
    const {
        singleTagState: { loading, data: bData }
    } = useAppSelector((state) => state.tags);

    const form = useForm<ITag>({
        defaultValues: {
            name: '',
            slug: '',
            active: false
        }
    });
    React.useEffect(() => {
        if (entityId) {
            dispatch(fetchSingleTag(entityId));
        }
    }, [entityId]);

    React.useEffect(() => {
        if (bData && entityId) {
            form.setValue('name', (bData as ITag)?.name || '');
        }
    }, [bData, entityId, form]);

    // Handle Input Change
    const handleInputChange = (e: any) => {
        const { name, value, type, files, checked } = e.target;

        dispatch(
            updateTagData({
                [name]:
                    type === 'file'
                        ? files?.[0]
                        : type === 'checkbox'
                            ? checked
                            : type === 'number'
                                ? Number(value)
                                : value
            })
        );
    };


    React.useEffect(() => {
        const name = (bData as ITag)?.name;
        if (name) {
            const generatedSlug = slugify(name, {
                lower: true,
                strict: true,
                trim: true,
            });
            dispatch(updateTagData({ ['slug']: generatedSlug }));
        }
    }, [(bData as ITag)?.name]);
    
    function onSubmit() {
        dispatch(addEditTag(entityId || null))
            .then((response: any) => {
                if (response.payload.success) {
                    router.push('/dashboard/tags');
                    toast.success(response.payload.message);
                }
            })
            .catch((err: any) => toast.error('Error:', err));
    }

    return (
        <PageContainer scrollable>
            <Card className="mx-auto mb-16 w-full">
                <CardHeader>
                    <CardTitle className="text-left text-2xl font-bold">
                        Tag Information
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                            <div className="grid grid-cols-1 gap-6">
                                <CustomTextField
                                    name="name"
                                    //   control={form.control}
                                    label="Name"
                                    placeholder="Enter your name"
                                    value={(bData as ITag)?.name}
                                    onChange={handleInputChange}
                                />
                                <CustomTextField
                                    name="slug"
                                    //   control={form.control}
                                    label="Slug"
                                    placeholder="Enter your Slug"
                                    value={(bData as ITag)?.slug}
                                    onChange={handleInputChange}
                                />
                            </div>

                            <Button type="submit">Submit</Button>
                        </form>
                    </Form>
                </CardContent>
            </Card>
        </PageContainer>
    );
}
