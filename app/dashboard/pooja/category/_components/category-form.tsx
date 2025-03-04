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
import { fetchTagList } from '@/redux/slices/tagsSlice';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import CustomTextEditor from '@/utils/CustomTextEditor';
import CustomReactSelect from '@/utils/CustomReactSelect';
import { debounce } from 'lodash';
import {
  addEditPoojaCategory,
  fetchSinglePoojaCategory,
  IPoojaCategory,
  updatePoojaCategoryData
} from '@/redux/slices/yugrishi_pooja_center/categorySlice';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

export default function CategoryForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singlePoojaCategoryState: { loading, data: cData = [] }
  } = useAppSelector((state) => state.poojaCategory);
  const [tagQuery, setTagQuery] = React.useState<string>('');

  const {
    tagListState: {
      loading: tagListLoading,
      data: tagsList = []
      // pagination: { totalCount }
    }
  } = useAppSelector((state) => state.tags);

  const debouncedSearchTags = React.useCallback(
    debounce((query) => {
      if (query) {
        dispatch(fetchTagList({ field: 'name', keyword: query }));
      }
    }, 800),
    [dispatch]
  );

  const handleSearchTag = (inputValue: string) => {
    setTagQuery(inputValue);
    debouncedSearchTags(inputValue);
  };

  const form = useForm({});

  console.log('The cData value is:', cData);
  useEffect(() => {
    if (entityId) {
      dispatch(fetchSinglePoojaCategory(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updatePoojaCategoryData({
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
    const requiredFields: (keyof IPoojaCategory)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IPoojaCategory)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IPoojaCategory]?: string } = {
        name: 'Name'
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
      dispatch(addEditPoojaCategory(entityId || null)).then((response: any) => {
        if (!response?.error) {
          router.push('/dashboard/pooja/category');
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
            Yugrishi Pooja Center Category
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
                          GENERAL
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
                              label="Name"
                              required={true}
                              placeholder="Enter your Yugrishi Pooja  Category Name"
                              value={(cData as IPoojaCategory)?.name}
                              onChange={handleInputChange}
                            />
                            {/* <CustomTextField
                              required={true}
                              name="slug"
                              // control={form.control}
                              label="Slug"
                              placeholder="Enter your Slug"
                              value={(cData as IPoojaCategory)?.slug}
                              onChange={handleInputChange}
                            /> */}
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(cData as IPoojaCategory)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                            <div className="space-y-2">
                              <label className="text-sm font-medium text-muted-foreground">
                                Select Category Type
                              </label>
                              <RadioGroup
                                className="flex space-x-4"
                                value={(cData as IPoojaCategory)?.type || ''}
                                onValueChange={(
                                  value: 'reference' | 'occasion'
                                ) =>
                                  handleInputChange({
                                    target: {
                                      name: 'type',
                                      value: value
                                    }
                                  })
                                }
                              >
                                <label className="flex cursor-pointer items-center space-x-2">
                                  <RadioGroupItem value="reference" />
                                  <span>Pooja By Reference</span>
                                </label>
                                <label className="flex cursor-pointer items-center space-x-2">
                                  <RadioGroupItem value="occasion" />
                                  <span>Pooja By Occasion</span>
                                </label>
                              </RadioGroup>
                            </div>
                            <CustomReactSelect
                              options={tagQuery ? tagsList : []}
                              isMulti
                              label="Tags"
                              getOptionLabel={(option) => option.name}
                              getOptionValue={(option) => option._id}
                              placeholder="Select Tags For Yugrishi Pooja List"
                              onInputChange={handleSearchTag}
                              onChange={(e: any) =>
                                handleInputChange({
                                  target: { name: 'tags', value: e }
                                })
                              }
                              value={(cData as IPoojaCategory)?.tags || []}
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
                        <CardTitle>
                          YUGRISHI POOJA CATEGORY WEB STATUS
                        </CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPoojaCategory)?.web?.active}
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
                          <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>WEB-ENGLISH</CardTitle>
                            {/* <Switch
                                                            checked={(cData as IPoojaCategory)?.web?.active}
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
                                value={
                                  (cData as IPoojaCategory)?.web?.title?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.shortDescription.en"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaCategory)?.web
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.en"
                                label="Description"
                                value={
                                  (cData as IPoojaCategory)?.web?.description
                                    ?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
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
                                value={
                                  (cData as IPoojaCategory)?.web?.title?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="web.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                // aria-controls={form.control}
                                value={
                                  (cData as IPoojaCategory)?.web
                                    ?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="web.description.hi"
                                label="Description"
                                value={
                                  (cData as IPoojaCategory)?.web?.description
                                    ?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'web.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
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
                      <CardHeader className="flex flex-row items-center justify-center gap-5">
                        <CardTitle className="">
                          YUGRISHI POOJA CATEGORY APP STATUS
                        </CardTitle>
                        <Switch
                          className="!m-0"
                          checked={(cData as IPoojaCategory)?.app?.active}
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

                        {/* English Content */}
                        <TabsContent value="English">
                          <CardHeader className="flex flex-row items-center justify-between">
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
                                value={
                                  (cData as IPoojaCategory)?.app?.title?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.en"
                                placeholder="Enter your Short Description"
                                value={
                                  (cData as IPoojaCategory)?.app
                                    ?.shortDescription?.en
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.en"
                                label="Description"
                                value={
                                  (cData as IPoojaCategory)?.app?.description
                                    ?.en || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.description.en',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
                              />
                            </div>
                          </CardContent>
                        </TabsContent>

                        {/* Hindi Content */}
                        <TabsContent value="Hindi">
                          <CardHeader className="flex flex-row items-center justify-between">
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
                                value={
                                  (cData as IPoojaCategory)?.app?.title?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>

                            <div className="space-y-1">
                              <Label htmlFor="name">Short Description</Label>
                              <Input
                                name="app.shortDescription.hi"
                                placeholder="Enter your Short Description"
                                value={
                                  (cData as IPoojaCategory)?.app
                                    ?.shortDescription?.hi
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <CustomTextEditor
                                name="app.description.hi"
                                label="Description"
                                value={
                                  (cData as IPoojaCategory)?.app?.description
                                    ?.hi || ''
                                }
                                onChange={(value) =>
                                  handleInputChange({
                                    target: {
                                      name: 'app.description.hi',
                                      value: value,
                                      type: 'text'
                                    }
                                  })
                                }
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
