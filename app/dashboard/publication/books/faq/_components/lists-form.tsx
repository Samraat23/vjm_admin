'use client';
import {
  FileCard,
  FileUploader,
  FileViewCard
} from '@/components/file-uploader';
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
import { Checkbox } from '@/components/ui/checkbox';
import { fetchTagList } from '@/redux/slices/tagsSlice';
import { debounce } from 'lodash';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomTextEditor from '@/utils/CustomTextEditor';
import {
  addEditBookListFaq,
  fetchSingleBookListFaq,
  IBookFaq,
  updateBookListFaqData
} from '@/redux/slices/publication/bookListFaqSlice';
import { fetchPublicationCategoryList } from '@/redux/slices/publication/categorySlice';
import { fetchAuthorList } from '@/redux/slices/publication/authorSlice';
import { fetchPublisherList } from '@/redux/slices/publication/publisherSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleBookListFaqState: { data: bData }
  } = useAppSelector((state) => state.bookListFaq);

  const {
    tagListState: { loading: tagListLoading, data: tagsList = [] }
  } = useAppSelector((state) => state.tags);

  const {
    publicationCategoryList: { data: categoryList = [] }
  } = useAppSelector((state) => state.publicationcategory);
  const {
    authorList: { data: authorList = [] }
  } = useAppSelector((state) => state.author);

  const {
    publisherListState: { data: publisherList = [] }
  } = useAppSelector((state) => state.publishers);

  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );
  const [mobBannerImage, setMobBannerImage] = React.useState<File | null>(null);
  const [featuredImage, setFeaturedImage] = React.useState<File | null>(null);
  const [thumbnailImage, setThumbnailImage] = React.useState<File | null>(null);

  console.log('The bData value is:', bData);

  // Code for the Multiple Selection on Search For Category DropDown
  const [categoryQuery, setCategoryQuery] = React.useState<string>('');
  // Debounced function for searching categories
  const debouncedSearchCategory = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(
          fetchPublicationCategoryList({ field: 'name', keyword: query })
        );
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
  const [tagQuery, setTagQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchTags = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchTagList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchTag = (inputValue: string) => {
    setTagQuery(inputValue);
    debouncedSearchTags(inputValue);
  };

  // Code for the Multiple Selection on Search For Tags DropDown
  const [authorQuery, setAuthorQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchAuthor = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchAuthorList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchAuthor = (inputValue: string) => {
    setAuthorQuery(inputValue);
    debouncedSearchAuthor(inputValue);
  };

  // Code for the Multiple Selection on Search For Tags DropDown
  const [pubisherQuery, setPublisherQuery] = React.useState<string>('');
  // Debounced function for searching Tags
  const debouncedSearchPublisher = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchPublisherList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );
  // Handle search input change
  const handleSearchPublisher = (inputValue: string) => {
    setPublisherQuery(inputValue);
    debouncedSearchPublisher(inputValue);
  };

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
    console.log('The handleInputChangeValue is:', name, value);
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
                        GENERAL & SEO DETAILS
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(handleSubmit)}
                          className="space-y-8"
                        >
                          {/* <div className="grid grid-cols-1 gap-6 md:grid-cols-2"> */}
                          <CustomTextField
                            name="name"
                            // control={form.control}
                            label="Title"
                            required={true}
                            placeholder="Enter your Book List Name "
                            value={(bData as IBookFaq)?.name}
                            onChange={handleInputChange}
                          />
                          <CustomTextField
                            name="sequence"
                            // control={form.control}
                            label="Sequence"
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
                          {/* </div> */}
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
                        // onCheckedChange={handleToggle}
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
                                placeholder="Enter your question"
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
                                placeholder="Enter your Short answer"
                                // aria-controls={form.control}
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
                                placeholder="Enter your question"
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
                                placeholder="Enter your answer"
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
                        checked={(bData as IBookFaq)?.web?.active}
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
                              <Label htmlFor="name">question</Label>
                              <Input
                                name="app.question.en"
                                placeholder="Enter your Short question"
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
                                placeholder="Enter your answer"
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
                              <Label htmlFor="name">question</Label>
                              <Input
                                name="app.question.hi"
                                placeholder="Enter your question"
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
                                placeholder="Enter your Answer"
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
