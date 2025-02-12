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
import slugify from 'slugify';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomDropdown from '@/utils/CustomDropdown';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import {
  addEditBookListFaq,
  fetchSingleBookListFaq,
  IBookFaq,
  updateBookListFaqData
} from '@/redux/slices/publication/bookListFaqSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleBookListFaqState: { data: bData }
  } = useAppSelector((state) => state.bookListFaq);

  const typeData = [
    { _id: 'spiritual', name: 'Spiritual' },
    { _id: 'ebook', name: 'Ebook' },
    { _id: 'jeeven', name: 'Jeeven Sanchetna' },
    { _id: 'enews', name: 'News Latter' }
  ];

  const form = useForm({});

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleBookListFaq(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateBookListFaqData({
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
    const requiredFields: (keyof IBookFaq)[] = ['name', 'type'];

    const missingFields = requiredFields.filter(
      (field) => !(bData as IBookFaq)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IBookFaq]?: string } = {
        name: 'Name',
        type: 'Type'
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
      dispatch(addEditBookListFaq(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/publication/books/faq');
          toast.success(response?.payload?.message);
        } else {
          toast.error(response.payload);
        }
      });
    } catch (error) {
      toast.error('Something Went Wrong');
    }
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Book List FAQ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-8">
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
                        GENERAL DETAILS
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(handleSubmit)}
                          className="space-y-8"
                        >
                          <CustomTextField
                            name="name"
                            label="Title"
                            required={true}
                            placeholder="Enter your Book List Name "
                            value={(bData as IBookFaq)?.name}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="sequence"
                            label="Sequence"
                            type="number"
                            required={true}
                            placeholder="Enter your Book List Name "
                            value={(bData as IBookFaq)?.sequence}
                            onChange={handleInputChange}
                          />
                          <CustomDropdown
                            label="Publication Type"
                            name="type"
                            placeholder="Select Your Type"
                            value={(bData as IBookFaq)?.type || ''}
                            defaultValue={(bData as IBookFaq)?.type || ''}
                            data={typeData}
                            onChange={(value) =>
                              handleInputChange({
                                target: {
                                  name: 'type',
                                  value: value.value
                                }
                              })
                            }
                          />
                        </form>
                      </Form>
                    </CardContent>
                  </Card>
                </TabsContent>

                {/* Web Tab Content */}
                <TabsContent value="web">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-center gap-5">
                      <CardTitle>BOOK LIST FAQ WEB STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(bData as IBookFaq)?.web?.active}
                        onCheckedChange={(checked: any) =>
                          handleInputChange({
                            target: {
                              type: 'checkbox',
                              name: 'web.active',
                              checked
                            }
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
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Question</Label>
                              <Input
                                name="web.question.en"
                                placeholder="Enter Your Question"
                                value={
                                  (bData as IBookFaq)?.web?.question?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Answer</Label>
                              <Input
                                name="web.answer.en"
                                placeholder="Enter Your Answer"
                                value={(bData as IBookFaq)?.web?.answer?.en}
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Question</Label>
                              <Input
                                name="web.question.hi"
                                placeholder="Enter Your Question"
                                value={
                                  (bData as IBookFaq)?.web?.question?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Answer</Label>
                              <Input
                                name="web.answer.hi"
                                placeholder="Enter Your Answer"
                                // aria-controls={form.control}
                                value={(bData as IBookFaq)?.web?.answer?.hi}
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </TabsContent>

                {/* App Tab Content */}
                <TabsContent value="app">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-center gap-5">
                      <CardTitle>BOOK LIST FAQ APP STATUS</CardTitle>
                      <Switch
                        className="!m-0"
                        checked={(bData as IBookFaq)?.app?.active}
                        // onCheckedChange={handleToggle}
                        onCheckedChange={(checked: any) =>
                          handleInputChange({
                            target: {
                              type: 'checkbox',
                              name: 'app.active',
                              checked
                            }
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
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Question</Label>
                              <Input
                                name="app.question.en"
                                placeholder="Enter Your Question"
                                value={
                                  (bData as IBookFaq)?.app?.question?.en || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Answer</Label>
                              <Input
                                name="app.answer.en"
                                placeholder="Enter Your Answer"
                                // aria-controls={form.control}
                                value={(bData as IBookFaq)?.app?.answer?.en}
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>

                      <TabsContent value="Hindi">
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Question</Label>
                              <Input
                                name="app.question.hi"
                                placeholder="Enter Your Question"
                                value={
                                  (bData as IBookFaq)?.app?.question?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Answer</Label>
                              <Input
                                name="app.answer.hi"
                                placeholder="Enter Your Answer"
                                // aria-controls={form.control}
                                value={(bData as IBookFaq)?.app?.answer?.hi}
                                onChange={handleInputChange}
                              />
                            </div>
                          </CardContent>
                        </>
                      </TabsContent>
                    </Tabs>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </CardContent>
        <CardFooter
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <Button type="submit" onClick={() => handleSubmit()}>
            Submit
          </Button>
        </CardFooter>
      </Card>
    </PageContainer>
  );
}
