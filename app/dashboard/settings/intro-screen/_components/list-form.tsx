'use client';
import * as React from 'react';
import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { Form, FormItem, FormLabel } from '@/components/ui/form';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import PageContainer from '@/components/layout/page-container';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  addEditIntroScreenList,
  updateIntroScreenListData,
  IIntroScreen,
  fetchSingleIntroScreenList
} from '@/redux/slices/introScreenSlice';
import { FileUploader, FileViewCard } from '@/components/file-uploader';

export default function ListForm() {
  const params = useSearchParams();
  const entityId = params.get('id');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const {
    singleIntroScreenState: { data: bData = [] }
  } = useAppSelector((state) => state.introScreen);

  const form = useForm<IIntroScreen>({ defaultValues: {} });
  const [deskBannerImage, setDeskBannerImage] = React.useState<File | null>(
    null
  );

  React.useEffect(() => {
    if (entityId) {
      dispatch(fetchSingleIntroScreenList(entityId));
    }
  }, [entityId]);

  const handleInputChange = (e: any) => {
    const { name, value, type, files, checked } = e.target;
    dispatch(
      updateIntroScreenListData({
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

  const onSubmit = () => {
    dispatch(addEditIntroScreenList(entityId || null))
      .then((response: any) => {
        if (response.payload.success) {
          router.push('/dashboard/settings/intro-screen');
          toast.success(response.payload.message);
        }
      })
      .catch((err: any) => toast.error('Error:', err));
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full max-w-4xl">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Intro Screen Information
          </CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <Tabs defaultValue="eng" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="eng">ENGLISH</TabsTrigger>
                  <TabsTrigger value="hin">HINDI</TabsTrigger>
                </TabsList>

                {/* English Tab */}
                <TabsContent value="eng">
                  <div className="space-y-4">
                    <Label htmlFor="title.en">Name</Label>
                    <Input
                      name="title.en"
                      placeholder="Enter your Title"
                      value={(bData as IIntroScreen)?.title?.en || ''}
                      onChange={handleInputChange}
                    />

                    <Label htmlFor="description.en">Description</Label>
                    <Input
                      name="description.en"
                      placeholder="Enter your Description"
                      value={(bData as IIntroScreen)?.description?.en || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                </TabsContent>

                {/* Hindi Tab */}
                <TabsContent value="hin">
                  <div className="space-y-4">
                    <Label htmlFor="title.hi">Name</Label>
                    <Input
                      name="title.hi"
                      placeholder="अपना शीर्षक दर्ज करें"
                      value={(bData as IIntroScreen)?.title?.hi || ''}
                      onChange={handleInputChange}
                    />

                    <Label htmlFor="description.hi">Description</Label>
                    <Input
                      name="description.hi"
                      placeholder="अपना विवरण दर्ज करें"
                      value={(bData as IIntroScreen)?.description?.hi || ''}
                      onChange={handleInputChange}
                    />
                  </div>
                </TabsContent>
              </Tabs>

              {/* Sequence Field */}
              <div className="space-y-2">
                <Label htmlFor="sequence">Sequence</Label>
                <Input
                  name="sequence"
                  type="number"
                  placeholder="Enter sequence number"
                  value={(bData as IIntroScreen)?.sequence || ''}
                  onChange={handleInputChange}
                />
              </div>

              <div className="space-y-2">
                <FormItem className="space-y-3">
                  <FormLabel>Image</FormLabel>
                  <FileUploader
                    value={deskBannerImage ? [deskBannerImage] : []}
                    onValueChange={(newFiles: any) => {
                      setDeskBannerImage(newFiles[0] || null);
                      handleInputChange({
                        target: {
                          name: 'image',
                          type: 'file',
                          files: newFiles
                        }
                      });
                    }}
                    accept={{ 'image/*': [] }}
                    maxSize={1024 * 1024 * 2}
                  />{' '}
                  <>
                    {typeof (bData as IIntroScreen)?.image === 'string' && (
                      <>
                        <div className="max-h-48 space-y-4">
                          <FileViewCard
                            existingImageURL={(bData as IIntroScreen)?.image}
                          />
                        </div>
                      </>
                    )}
                  </>
                </FormItem>
              </div>

              <div className="pt-4">
                <Button type="submit" className="w-full">
                  Submit
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
