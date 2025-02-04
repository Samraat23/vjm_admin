'use client';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form, FormItem, FormLabel } from '@/components/ui/form';

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter
} from '@/components/ui/card';
import PageContainer from '@/components/layout/page-container';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';

import { useRouter, useSearchParams } from 'next/navigation';

import { toast } from 'sonner';
import {
  addEditTag,
  fetchSingleTag,
  ITag,
  updateTagData
} from '@/redux/slices/tagsSlice';
import slugify from 'slugify';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileUploader } from '@/components/file-uploader';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';

export default function TagForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleTagState: { loading, data: bData = [] }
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

    console.log('title hindi and engis :', name, value, type);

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
        trim: true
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
            <form onSubmit={form.handleSubmit(onSubmit)} className="">
              {/* <div className="grid grid-cols-1 gap-6">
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
                            </div> */}

              <div className="flex items-center space-x-2">
                <Tabs defaultValue="gen" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="gen"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      GENERAL
                    </TabsTrigger>

                    <TabsTrigger
                      value="eng"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      ENGLISH
                    </TabsTrigger>
                    <TabsTrigger
                      value="hin"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      HINDI
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="gen">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          GENERAL DETAILS
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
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
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="eng">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          English Tag
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          <div className="space-y-1">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              name="title.en"
                              placeholder="Enter your Tag Name"
                              value={(bData as ITag)?.title?.en}
                              onChange={handleInputChange}
                            />
                          </div>
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="hin">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          Hindi Tag
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <form className="space-y-8">
                          <div className="space-y-1">
                            <Label htmlFor="name">Name</Label>
                            <Input
                              name="title.hi"
                              placeholder="Enter your Tag Name"
                              value={(bData as ITag)?.title?.hi}
                              onChange={handleInputChange}
                            />
                          </div>
                        </form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>

              <Button type="submit">Submit</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
