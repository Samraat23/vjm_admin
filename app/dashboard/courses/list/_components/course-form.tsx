'use client';

import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormLabel, FormItem, FormMessage } from '@/components/ui/form';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import {
  Command,
  CommandGroup,
  CommandItem,
  CommandList,
  CommandEmpty
} from '@/components/ui/command';
import { Check, ChevronsUpDown } from 'lucide-react';

const languages = [
  { label: 'English', value: 'en' },
  { label: 'Hindi', value: 'hn' }
] as const;

const FormSchema = z.object({
  search: z.string().optional(),
  language: z.string({
    required_error: 'Please select a language.'
  }),
  tabs: z.string().default('seo') // Set default value for the tabs
});

const MediaFormSchema = z.object({
  text: z.string().min(1, 'Text is required'),
  image: z
    .instanceof(FileList)
    .refine((files) => files.length === 1, 'Please upload an image file'),
  audio: z
    .instanceof(FileList)
    .refine((files) => files.length === 1, 'Please upload an audio file')
});

export default function CourseForm() {
  const formMethods = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      search: '',
      language: '',
      tabs: 'seo' // Set default tab as 'seo'
    }
  });

  const mediaFormMethods = useForm({
    resolver: zodResolver(MediaFormSchema),
    defaultValues: {
      text: '',
      image: undefined,
      audio: undefined
    }
  });

  const { handleSubmit, setValue, watch } = formMethods;
  const {
    handleSubmit: handleMediaSubmit,
    formState: { errors: mediaErrors }
  } = mediaFormMethods;

  const selectedTab = watch('tabs');

  const onSubmit = (data: any) => {
    console.log('Course Form Submitted:', data);
  };

  const onMediaSubmit = (data: any) => {
    console.log('Media Form Submitted:', data);
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            Course Information
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FormProvider {...formMethods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-6 md:grid-cols-1">
                <FormLabel>Content Permission</FormLabel>
                <div className="flex items-center space-x-2">
                  <Tabs
                    defaultValue="seo"
                    value={selectedTab}
                    onValueChange={(value) => setValue('tabs', value)}
                    className="mt-4 w-full"
                  >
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

                    <TabsContent value="seo">
                      <p className="text-sm">No dropdown available for SEO.</p>
                    </TabsContent>
                  </Tabs>
                </div>

                {/* Conditionally render the language selector based on selected tab */}
                {selectedTab !== 'seo' && (
                  <FormItem>
                    <FormLabel>Language:</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="w-full justify-between"
                        >
                          {watch('language')
                            ? languages.find(
                                (language) =>
                                  language.value === watch('language')
                              )?.label
                            : 'Select language'}
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-full p-0">
                        <Command>
                          <CommandList>
                            <CommandEmpty>No language found.</CommandEmpty>
                            <CommandGroup>
                              {languages.map((language) => (
                                <CommandItem
                                  value={language.label}
                                  key={language.value}
                                  onSelect={() =>
                                    setValue('language', language.value)
                                  }
                                >
                                  {language.label}
                                  <Check
                                    className={`ml-auto ${
                                      language.value === watch('language')
                                        ? 'opacity-100'
                                        : 'opacity-0'
                                    }`}
                                  />
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              </div>

              {selectedTab !== 'seo' && (
                <FormProvider {...mediaFormMethods}>
                  <form
                    onSubmit={handleMediaSubmit(onMediaSubmit)}
                    className="space-y-8"
                  >
                    {/* Text Input */}
                    <FormItem>
                      <FormLabel>Text</FormLabel>
                      <input
                        type="text"
                        {...mediaFormMethods.register('text')}
                        className="input-class w-full rounded-md border px-4 py-2"
                      />
                      {mediaErrors.text && (
                        <FormMessage>{mediaErrors.text.message}</FormMessage>
                      )}
                    </FormItem>

                    {/* Image Upload */}
                    <FormItem>
                      <FormLabel>Upload Image</FormLabel>
                      <input
                        type="file"
                        accept="image/*"
                        {...mediaFormMethods.register('image')}
                        className="input-class w-full rounded-md border px-4 py-2"
                      />
                      {mediaErrors.image && (
                        <FormMessage>{mediaErrors.image.message}</FormMessage>
                      )}
                    </FormItem>

                    {/* Audio Upload */}
                    <FormItem>
                      <FormLabel>Upload Audio</FormLabel>
                      <input
                        type="file"
                        accept="audio/*"
                        {...mediaFormMethods.register('audio')}
                        className="input-class w-full rounded-md border px-4 py-2"
                      />
                      {mediaErrors.audio && (
                        <FormMessage>{mediaErrors.audio.message}</FormMessage>
                      )}
                    </FormItem>

                    <Button type="submit" className="mt-6 w-full">
                      Submit
                    </Button>
                  </form>
                </FormProvider>
              )}
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
