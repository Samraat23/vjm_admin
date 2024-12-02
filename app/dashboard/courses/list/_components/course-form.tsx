'use client';

import PageContainer from '@/components/layout/page-container';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Form, FormLabel, FormItem, FormMessage } from '@/components/ui/form';
import { DataTableSearch } from '@/components/ui/table/data-table-search';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, FormProvider } from 'react-hook-form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from '@/components/ui/command';
import { z } from 'zod';
import { Check, ChevronsUpDown } from 'lucide-react';

const languages = [
  { label: 'English', value: 'en' },
  { label: 'French', value: 'fr' },
  { label: 'German', value: 'de' },
  { label: 'Spanish', value: 'es' },
  { label: 'Portuguese', value: 'pt' },
  { label: 'Russian', value: 'ru' },
  { label: 'Japanese', value: 'ja' },
  { label: 'Korean', value: 'ko' },
  { label: 'Chinese', value: 'zh' }
] as const;

const FormSchema = z.object({
  search: z.string().optional(),
  language: z.string({
    required_error: 'Please select a language.'
  })
});

export default function CourseForm() {
  const formMethods = useForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      search: '',
      language: ''
    }
  });

  const { handleSubmit, setValue, watch } = formMethods;

  const onSubmit = (data: any) => {
    console.log('Submitted data:', data);
  };

  return (
    <PageContainer scrollable>
      <Card className="mx-auto mb-16 w-full">
        <CardHeader>
          <CardTitle className="text-left text-2xl font-bold">
            {`Course Information`}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <FormProvider {...formMethods}>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="gird-cols-1 grid gap-6 md:grid-cols-1">
                <FormLabel>Content Permission</FormLabel>
                <div className="flex items-center space-x-2">
                  <FormLabel>APP</FormLabel>
                  <Checkbox />
                  <FormLabel>WEB</FormLabel>
                  <Checkbox />
                  <FormLabel>SEO</FormLabel>
                  <Checkbox />
                </div>
                <FormItem>
                  <FormLabel>Language : </FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        role="combobox"
                        className="w-[200px] justify-between"
                      >
                        {watch('language')
                          ? languages.find(
                              (language) => language.value === watch('language')
                            )?.label
                          : 'Select language'}
                        <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0">
                      <Command>
                        <CommandInput placeholder="Search language..." />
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
              </div>
              <Button type="submit">Submit</Button>
            </form>
          </FormProvider>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
