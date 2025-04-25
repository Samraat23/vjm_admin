'use client';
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
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import { Loader2 } from 'lucide-react';
import {
  addEditSubEventFaqList,
  fetchSubEventFaqList,
  fetchSingleSubFaqList,
  ISubEventFaq,
  updateSubEventFaqListData
} from '@/redux/slices/events/utils/eventSubFaqSlice';
import CustomTextEditor from '@/utils/CustomTextEditor';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const subEventId = params.get('subEventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleSubEventFaqState: {
      loading: subEventFaqLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.subEventFaq);

  // Code for the Multiple Selection on Search For Tags DropDown
  const [tagQuery, setTagQuery] = React.useState<string>('');

  useEffect(() => {
    dispatch(fetchSubEventFaqList());
  }, []);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleSubFaqList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateSubEventFaqListData({ ['eventId']: eventId }));
    }
    if (subEventId) {
      dispatch(updateSubEventFaqListData({ ['subEventId']: subEventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateSubEventFaqListData({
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
    const requiredFields: (keyof ISubEventFaq)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as ISubEventFaq)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof ISubEventFaq]?: string } = {
        name: 'name'
      };

      const missingFieldLabels = missingFields.map(
        (field) => fieldLabels[field] || field
      );
      toast.error(
        `Please fill the required fields: ${missingFieldLabels.join(', ')}`
      );
      return;
    }

    try {
      dispatch(addEditSubEventFaqList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/sub-events-faq?eventId=${eventId}`
            );
            toast.success(response?.payload?.message);
          } else {
            toast.error(response.payload);
          }
        }
      );
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  const languageData = [
    { _id: 'hi', name: 'Hindi' },
    { _id: 'en', name: 'English' }
  ];

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly SUB Event FAQ's List
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmit)}
              className="space-y-8"
            >
              <div className="flex items-center space-x-2">
                <Tabs defaultValue="seo" className="mt-4 w-full">
                  <TabsList className="flex w-full space-x-1 p-0">
                    <TabsTrigger
                      value="seo"
                      className="flex-1 rounded-md py-2 text-center hover:bg-gray-200"
                    >
                      GENERAL
                    </TabsTrigger>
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

                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>GENERAL</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <Form {...form}>
                          <form
                            onSubmit={form.handleSubmit(handleSubmit)}
                            className="space-y-8"
                          >
                            {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}

                            <div className="space-y-1">
                              <Label htmlFor="name">Title</Label>
                              <Input
                                name="name"
                                placeholder="Enter your Title"
                                value={(wData as ISubEventFaq)?.name || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Sequence</Label>
                              <Input
                                name="sequence"
                                placeholder="Enter your Sequence"
                                value={(wData as ISubEventFaq)?.sequence || ''}
                                type="number"
                                onChange={handleInputChange}
                              />
                            </div>

                            {/* </div> */}
                          </form>
                        </Form>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  {/* Web Tab Content */}
                  <TabsContent value="english">
                    <Card>
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle>
                          MONTHLY SUB EVENT FAQ'S ENGLISH CONTENT
                        </CardTitle>
                      </CardHeader>
                      <>
                        <CardContent className="space-y-2">
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="content.question.en"
                              label="Question"
                              value={
                                (wData as ISubEventFaq)?.content?.question
                                  ?.en || ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'content.question.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                          <div className="space-y-1">
                            <CustomTextEditor
                              name="content.answer.en"
                              label="Answer"
                              value={
                                (wData as ISubEventFaq)?.content?.answer?.en ||
                                ''
                              }
                              onChange={(value) =>
                                handleInputChange({
                                  target: {
                                    name: 'content.answer.en',
                                    value: value,
                                    type: 'text'
                                  }
                                })
                              }
                            />
                          </div>
                        </CardContent>
                      </>
                    </Card>
                  </TabsContent>

                  {/* App Tab Content */}
                  <TabsContent value="hindi">
                    <Card>
                      <Card>
                        <CardHeader className="flex flex-row items-center justify-center gap-5">
                          <CardTitle>
                            MONTHLY SUB EVENT FAQ'S HINDI CONTENT
                          </CardTitle>
                        </CardHeader>
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.question.hi"
                                label="Question"
                                value={
                                  (wData as ISubEventFaq)?.content?.question
                                    ?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.question.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="content.answer.hi"
                                label="Answer"
                                value={
                                  (wData as ISubEventFaq)?.content?.answer
                                    ?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'content.answer.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </>
                      </Card>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </form>
          </Form>
        </CardContent>
        <CardFooter
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <Button
            type="submit"
            onClick={() => handleSubmit()}
            disabled={!!addEditLoading}
          >
            {addEditLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submit...
              </>
            ) : (
              'Submit'
            )}
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
