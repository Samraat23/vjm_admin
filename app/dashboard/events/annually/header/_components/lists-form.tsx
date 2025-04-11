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
import { Form } from '@/components/ui/form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import CustomTextField from '@/utils/CustomTextField';
import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import {
  addEditHeaderEventList,
  fetchSingleHeaderEventList,
  IHeaderEvent,
  updateHeaderEventListData,
  fetchHeaderEventList
} from '@/redux/slices/events/annually/utils/headerEventSlice';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import CustomReactSelect from '@/utils/CustomReactSelect';
import CustomDropdown from '@/utils/CustomDropdown';
import slugify from 'slugify';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    singleHeaderEventState: {
      loading: headerListLoading,
      addEditLoading,
      data: cData = []
    }
  } = useAppSelector((state) => state.headerEvents);

  const {
    headerEventList: {
      loading: headerList,
      data: pData = [],
      pagination: { totalCount }
    }
  } = useAppSelector((state) => state.headerEvents);
  const allHeader: IHeaderEvent[] = pData;

  console.log('testing {hase', allHeader);
  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleHeaderEventList(entityId));
    }
  }, [entityId]);
  const page = 1;
  const pageSize = 100000;
  useEffect(() => {
    dispatch(
      fetchHeaderEventList({
        page,
        pageSize,
        keyword: '',
        field: '',
        active: '',
        exportData: true,
        entityId: entityId || ''
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateHeaderEventListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  //handle dropdon input changes
  const handleDropdownChange = (e: any) => {
    const { name, value } = e;

    dispatch(
      updateHeaderEventListData({ [name]: value }) // .then(handleReduxResponse());
    );
  };

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    console.log('lajcndkajn', name, value);
    dispatch(
      updateHeaderEventListData({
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
    const requiredFields: (keyof IHeaderEvent)[] = ['title'];

    const missingFields = requiredFields.filter(
      (field) => !(cData as IHeaderEvent)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IHeaderEvent]?: string } = {
        title: 'Title'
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
      dispatch(addEditHeaderEventList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(`/dashboard/events/annually/header?eventId=${eventId}`);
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

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Header Event List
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
                  <TabsContent value="seo">
                    <Card className="mx-auto mb-16 w-full">
                      <CardContent>
                        <Form {...form}>
                          <form
                            onSubmit={form.handleSubmit(handleSubmit)}
                            className="space-y-8"
                          >
                            <Tabs
                              defaultValue="English"
                              className="mt-4 w-full"
                            >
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
                                  <CustomTextField
                                    name="title.en"
                                    // control={form.control}
                                    label="Title"
                                    // required={true}
                                    placeholder="Enter your Title in English"
                                    value={(cData as IHeaderEvent)?.title?.en}
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>
                              <TabsContent value="Hindi">
                                <>
                                  <CustomTextField
                                    name="title.hi"
                                    // control={form.control}
                                    label="Title"
                                    placeholder="Enter your Title in Hindi"
                                    value={
                                      (cData as IHeaderEvent)?.title?.hi || ''
                                    }
                                    onChange={handleInputChange}
                                  />
                                </>
                              </TabsContent>
                            </Tabs>
                            <CustomTextField
                              name="sequence"
                              // control={form.control}
                              label="Sequence"
                              placeholder="Enter your Sequence"
                              type="number"
                              value={(cData as IHeaderEvent)?.sequence || ''}
                              onChange={handleInputChange}
                            />
                            <CustomTextField
                              name="sectionId"
                              label="section Id"
                              placeholder="Enter the CSS Id"
                              value={(cData as IHeaderEvent)?.sectionId || ''}
                              type="text"
                              onChange={handleInputChange}
                            />
                            <div className="space-y-1 ">
                              <Label htmlFor="parent" className="space-x-3">
                                Parent Status
                              </Label>
                              <Switch
                                className="!m-0"
                                checked={(cData as IHeaderEvent)?.parent}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'parent',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Parent Status"
                              />
                            </div>
                            {(cData as IHeaderEvent)?.parent && (
                              <>
                                <CustomDropdown
                                  control={form.control}
                                  label="Parent"
                                  name="parentId"
                                  // placeholder="Select id parent"
                                  defaultValue="default"
                                  data={allHeader.map((header) => ({
                                    title: header?.title?.en,
                                    _id: header._id
                                  }))}
                                  value={(cData as IHeaderEvent)?.parentId}
                                  onChange={handleDropdownChange}
                                />
                              </>
                            )}

                            <div className="space-y-1 ">
                              <Label htmlFor="name" className="space-x-3">
                                Button Status
                              </Label>
                              <Switch
                                className="!m-0"
                                checked={(cData as IHeaderEvent)?.button}
                                onCheckedChange={(checked: any) =>
                                  handleInputChange({
                                    target: {
                                      type: 'checkbox',
                                      name: 'button',
                                      checked
                                    }
                                  })
                                }
                                aria-label="Toggle Active Status"
                              />
                            </div>

                            {(cData as IHeaderEvent)?.button && (
                              <>
                                <Tabs
                                  defaultValue="English"
                                  className="mt-4 w-full"
                                >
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
                                      <CustomTextField
                                        name="buttonText.en"
                                        // control={form.control}
                                        label="Button Text"
                                        // required={true}
                                        placeholder="Enter your Title in English"
                                        value={
                                          (cData as IHeaderEvent)?.buttonText
                                            ?.en
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </>
                                  </TabsContent>
                                  <TabsContent value="Hindi">
                                    <>
                                      <CustomTextField
                                        name="buttonText.hi"
                                        // control={form.control}
                                        label="Button Text"
                                        placeholder="Enter your Button Text in Hindi"
                                        value={
                                          (cData as IHeaderEvent)?.buttonText
                                            ?.hi || ''
                                        }
                                        onChange={handleInputChange}
                                      />
                                    </>
                                  </TabsContent>
                                </Tabs>
                                <div className="space-y-3">
                                  <Label htmlFor="readTextColor">
                                    Read Text Color
                                  </Label>
                                  <div className="flex items-center gap-2">
                                    <Input
                                      type="color"
                                      name="buttonTextColor"
                                      value={
                                        (cData as IHeaderEvent)
                                          ?.buttonTextColor || '#000000'
                                      }
                                      onChange={handleInputChange}
                                      className="h-10 w-12 cursor-pointer p-1"
                                    />
                                    <Input
                                      type="text"
                                      name="buttonTextColor"
                                      value={
                                        (cData as IHeaderEvent)
                                          ?.buttonTextColor || '#000000'
                                      }
                                      // onChange={handleInputChange}
                                      placeholder="Enter color hex code"
                                      className="flex-1"
                                    />
                                  </div>
                                  <div className="space-y-3">
                                    <Label htmlFor="textColour">
                                      Read Background Color
                                    </Label>
                                    <div className="flex items-center gap-2">
                                      <Input
                                        type="color"
                                        name="buttonBgColor"
                                        value={
                                          (cData as IHeaderEvent)
                                            ?.buttonBgColor || '#000000'
                                        }
                                        onChange={handleInputChange}
                                        className="h-10 w-12 cursor-pointer p-1"
                                      />
                                      <Input
                                        type="text"
                                        name="buttonBgColor"
                                        value={
                                          (cData as IHeaderEvent)
                                            ?.buttonBgColor || '#000000'
                                        }
                                        onChange={handleInputChange}
                                        className="flex-1"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </>
                            )}
                            <div className="!mt-3">
                              <Label htmlFor="linkAttachment">Link</Label>
                              <Input
                                type="url"
                                name="Link"
                                placeholder="Enter Link "
                                value={(cData as IHeaderEvent)?.Link || ''}
                                onChange={handleInputChange}
                              />
                            </div>
                          </form>
                        </Form>
                      </CardContent>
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
