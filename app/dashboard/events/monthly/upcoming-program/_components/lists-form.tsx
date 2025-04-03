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
import { Loader2 } from 'lucide-react';
import {
  addEditEventUpcomingProgramList,
  fetchSingleEventUpcomingProgramList,
  IEventUpcomingProgram,
  updateEventUpcomingListData
} from '@/redux/slices/events/utils/upcomingProgramSlice';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const eventId = params.get('eventId');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleEventUpcomingState: {
      loading: upcomingProgramLoading,
      addEditLoading,
      data: wData = []
    }
  } = useAppSelector((state) => state.eventUpcomingProgram);

  console.log('The Data value is:', wData);

  const form = useForm();

  useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleEventUpcomingProgramList(entityId));
    }
  }, [entityId]);

  useEffect(() => {
    if (eventId) {
      dispatch(updateEventUpcomingListData({ ['eventId']: eventId }));
    }
  }, [eventId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateEventUpcomingListData({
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
    const requiredFields: (keyof IEventUpcomingProgram)[] = ['name'];

    const missingFields = requiredFields.filter(
      (field) => !(wData as IEventUpcomingProgram)?.[field]
    );

    if (missingFields.length > 0) {
      const fieldLabels: { [key in keyof IEventUpcomingProgram]?: string } = {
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
      dispatch(addEditEventUpcomingProgramList(entityId || null)).then(
        (response: any) => {
          if (!response?.error) {
            router.push(
              `/dashboard/events/monthly/upcoming-program?eventId=${eventId}`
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

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Monthly Upcoming Program List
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
                      GENERAL & SEO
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

                            <div className="space-y-1">
                              <Label htmlFor="name">Name</Label>
                              <Input
                                name="name"
                                placeholder="Enter Upcoming Event Program Name"
                                value={
                                  (wData as IEventUpcomingProgram)?.name || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Sequence</Label>
                              <Input
                                name="sequence"
                                placeholder="Enter your Sequence"
                                value={
                                  (wData as IEventUpcomingProgram)?.sequence ||
                                  ''
                                }
                                type="number"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Link</Label>
                              <Input
                                name="link"
                                placeholder="Enter your program link"
                                value={
                                  (wData as IEventUpcomingProgram)?.link || ''
                                }
                                type="text"
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Date Time</Label>
                              <Input
                                name="dateTime"
                                placeholder="Enter you Program Date Time"
                                value={
                                  (wData as IEventUpcomingProgram)?.dateTime ||
                                  ''
                                }
                                type="datetime-local"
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
                          Monthly Event Upcoming Program English
                        </CardTitle>
                      </CardHeader>
                      <>
                        <CardContent className="space-y-2">
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Name</Label>
                            <Input
                              name="program.title.en"
                              placeholder="Enter your Title"
                              value={
                                (wData as IEventUpcomingProgram)?.program?.title
                                  ?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Location</Label>
                            <Input
                              name="program.location.en"
                              placeholder="Enter your Program Location"
                              // aria-controls={form.control}
                              value={
                                (wData as IEventUpcomingProgram)?.program
                                  ?.location?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Date</Label>
                            <Input
                              name="program.date.en"
                              placeholder="Enter your Program Date"
                              // aria-controls={form.control}
                              value={
                                (wData as IEventUpcomingProgram)?.program?.date
                                  ?.en || ''
                              }
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="space-y-1">
                            <Label htmlFor="name">Program Time </Label>
                            <Input
                              name="program.time.en"
                              placeholder="Enter your Program Time"
                              // aria-controls={form.control}
                              value={
                                (wData as IEventUpcomingProgram)?.program?.time
                                  ?.en || ''
                              }
                              onChange={handleInputChange}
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
                            Monthly Event Upcoming Program Hindi
                          </CardTitle>
                        </CardHeader>
                        <>
                          <CardContent className="space-y-2">
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Name</Label>
                              <Input
                                name="program.title.hi"
                                placeholder="Enter your Title"
                                value={
                                  (wData as IEventUpcomingProgram)?.program
                                    ?.title?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Location</Label>
                              <Input
                                name="program.location.hi"
                                placeholder="Enter your Program Location"
                                // aria-controls={form.control}
                                value={
                                  (wData as IEventUpcomingProgram)?.program
                                    ?.location?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Date</Label>
                              <Input
                                name="program.date.hi"
                                placeholder="Enter your Program Date"
                                // aria-controls={form.control}
                                value={
                                  (wData as IEventUpcomingProgram)?.program
                                    ?.date?.hi || ''
                                }
                                onChange={handleInputChange}
                              />
                            </div>
                            <div className="space-y-1">
                              <Label htmlFor="name">Program Time </Label>
                              <Input
                                name="program.time.hi"
                                placeholder="Enter your Program Time"
                                // aria-controls={form.control}
                                value={
                                  (wData as IEventUpcomingProgram)?.program
                                    ?.time?.hi || ''
                                }
                                onChange={handleInputChange}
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
