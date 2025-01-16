'use client';
import { FileUploader } from '@/components/file-uploader';
import PageContainer from '@/components/layout/page-container';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import {
  addEditCourse,
  ICourse,
  updateCourseData
} from '@/redux/slices/courseSlice';
import CustomTextField from '@/utils/CustomTextField';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

export default function Courseform() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {
    singleCourseState: { loading, data: eData = [] }
  } = useAppSelector((state) => state.course);
  const [webEngAudioFiles, setWebEngAudioFiles] = React.useState<File[]>([]);
  const [webEngImageFiles, setWebEngImageFiles] = React.useState<File[]>([]);
  const [webHinAudioFiles, setWebHinAudioFiles] = React.useState<File[]>([]);
  const [webHinImageFiles, setWebHinImageFiles] = React.useState<File[]>([]);

  const form = useForm<ICourse>({
    defaultValues: {
      web_eng_title: '',
      web_eng_text: '',
      // web_eng_img: '',
      // web_eng_audio: '',
      web_hin_title: '',
      web_hin_text: ''
      // web_hin_img: '',
      // web_hin_audio: ''
    }
  });

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('state 1 : ', e.target.value);
    dispatch(
      updateCourseData({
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

  function onSubmit() {
    console.log('start');
    dispatch(addEditCourse(entityId || null))
      .then((response) => {
        console.log('start 2', response);
        if (response.payload.success) {
          console.log('start 3');
          router.push('/dashboard/courses/list');
          toast.success(response.payload.message);

          form.reset();
          setWebEngImageFiles([]);
          setWebEngAudioFiles([]);
          setWebHinImageFiles([]);
          setWebHinAudioFiles([]);
        }
      })
      .catch((err: any) => toast.error('Error:', err));
    console.log('start 4');
  }

  useEffect(() => {
    if (webEngImageFiles?.length > 0) {
      dispatch(updateCourseData({ web_eng_img: webEngImageFiles }));
    }

    if (webEngAudioFiles?.length > 0) {
      dispatch(updateCourseData({ web_eng_audio: webEngAudioFiles }));
    }

    if (webHinImageFiles?.length > 0) {
      dispatch(updateCourseData({ web_hin_img: webHinImageFiles }));
    }

    if (webHinAudioFiles?.length > 0) {
      dispatch(updateCourseData({ web_hin_audio: webHinAudioFiles }));
    }
  }, [
    webEngImageFiles,
    webEngAudioFiles,
    webHinAudioFiles,
    webHinImageFiles,
    dispatch
  ]);

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Course Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Form  */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="web" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-2">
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
                    <TabsTrigger
                      value="seo"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      SEO
                    </TabsTrigger>
                  </TabsList>

                  {/* Web Tab Content */}
                  <TabsContent value="web">
                    <Card>
                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2">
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
                          <CardHeader>
                            <CardTitle>WEB-English</CardTitle>
                            <CardDescription>
                              Welcome to Web English Course
                            </CardDescription>
                          </CardHeader>

                          {/* English Form */}
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              {/* <Label htmlFor="name">Title</Label> */}
                              <CustomTextField
                                name="web_eng_title"
                                label="Title"
                                placeholder="Enter your name"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              {/* <Label htmlFor="username">Text</Label> */}
                              <CustomTextField
                                name="web_eng_text"
                                placeholder="Enter Your Text"
                                label="Text"
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <FormItem className="space-y-3">
                                <FormLabel>Image</FormLabel>
                                <FileUploader
                                  onValueChange={setWebEngImageFiles}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                              </FormItem>
                            </div>

                            <div className="space-y-1">
                              <FormItem className="space-y-3">
                                <FormLabel>Audio</FormLabel>
                                <FileUploader
                                  onValueChange={setWebEngAudioFiles}
                                  accept={{ 'audio/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                              </FormItem>
                            </div>
                          </CardContent>

                          <CardFooter>
                            <Button type="submit">Save changes</Button>
                          </CardFooter>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader>
                            <CardTitle>WEB-Hindi</CardTitle>
                            <CardDescription>
                              Welcome to Web Hindi Course
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              {/* <Label htmlFor="name">Title</Label> */}
                              <CustomTextField
                                name="web_hin_title"
                                placeholder="Enter Your Title"
                                label="Title"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              {/* <Label htmlFor="username">Text</Label> */}
                              <CustomTextField
                                name="web_hin_text"
                                placeholder="Enter Your Text"
                                label="Text"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="picture">Image</Label>
                              <FileUploader
                                onValueChange={setWebHinImageFiles}
                                accept={{ 'image/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="picture">Audio</Label>
                              <FileUploader
                                onValueChange={setWebHinAudioFiles}
                                accept={{ 'audio/*': [] }}
                                maxSize={1024 * 1024 * 2}
                              />
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button>Save changes</Button>
                          </CardFooter>
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="app">
                    <Card>
                      <Tabs defaultValue="English" className="mt-4 w-full">
                        <TabsList className="flex w-full space-x-2">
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
                          <CardHeader>
                            <CardTitle>APP-English</CardTitle>
                            <CardDescription>
                              Welcome to APP English Course
                            </CardDescription>
                          </CardHeader>

                          {/* English Form */}
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input placeholder="Enter your Title" />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="username">Text</Label>
                              <Input placeholder="Enter Your Text" />
                            </div>

                            <div className="space-y-1">
                              {/* <Label htmlFor="web-engish-picture">Images</Label>
                              <Input
                                id="web-english-picture"
                                type="file"
                                accept="image/*"
                              /> */}

                              <FormItem className="space-y-3">
                                <FormLabel>Image</FormLabel>
                                <FileUploader
                                  onChange={handleInputChange}
                                  accept={{ 'image/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                              </FormItem>
                            </div>

                            <div className="space-y-1">
                              <FormItem className="space-y-3">
                                <FormLabel>Audio</FormLabel>
                                <FileUploader
                                  onChange={handleInputChange}
                                  accept={{ 'audio/*': [] }}
                                  maxSize={1024 * 1024 * 2}
                                />
                              </FormItem>
                            </div>
                          </CardContent>

                          <CardFooter>
                            <Button type="submit">Save changes</Button>
                          </CardFooter>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader>
                            <CardTitle>APP-Hindi</CardTitle>
                            <CardDescription>
                              Welcome to APP Hindi Course
                            </CardDescription>
                          </CardHeader>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input id="name" defaultValue="App Hindi Title" />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="username">Text</Label>
                              <Input
                                id="username"
                                defaultValue="App Hindi Text"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="picture">Images</Label>
                              <Input
                                id="picture"
                                type="file"
                                accept="image/*"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="picture">Audio</Label>
                              <Input
                                id="picture"
                                type="file"
                                accept="audio/*"
                              />
                            </div>
                          </CardContent>
                          <CardFooter>
                            <Button>Save changes</Button>
                          </CardFooter>
                        </TabsContent>
                      </Tabs>
                    </Card>
                  </TabsContent>

                  {/* SEO Tab Content */}
                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      {/* Heading */}
                      <CardHeader>
                        <CardTitle className="text-left text-lg font-bold">
                          GENERAL & SEO DETAILS
                        </CardTitle>
                      </CardHeader>

                      <CardContent>
                        {/* Form  */}
                        <CustomTextField
                          name="name"
                          label="Name"
                          required={true}
                          placeholder="Enter your Course Name"
                        />

                        <CustomTextField
                          name="slug"
                          label="Slug"
                          required={true}
                          placeholder="Enter your Slug"
                        />

                        <CustomTextField
                          name="sequence"
                          label="Sequence"
                          placeholder="Enter your Sequence"
                        />

                        <CustomTextField
                          name="metaTitle"
                          label="Meta Title"
                          placeholder="Enter your Meta Title"
                        />

                        <CustomTextField
                          name="metaDescription"
                          label="Meta Description"
                          placeholder="Enter your Description"
                        />
                        <CustomTextField
                          name="metaKeyword"
                          label="Meta Keywords"
                          placeholder="Enter your Keywords"
                        />

                        <FormItem className="space-y-3">
                          <FormLabel>Banner Image</FormLabel>
                          <FileUploader
                            accept={{ 'image/*': [] }}
                            maxSize={1024 * 1024 * 2}
                          />
                        </FormItem>
                      </CardContent>
                      <CardFooter>
                        <Button>Save</Button>
                      </CardFooter>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
