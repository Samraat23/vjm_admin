import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { FieldValues, FieldPath, Control } from 'react-hook-form';
import { Textarea } from '@/components/ui/textarea';

interface CustomTextFieldProps<TFieldValues extends FieldValues> {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  label: string;
  placeholder?: string;
  value?: string;
  type?: string;
  multiple?: boolean;
  className?: string;
  errorMsg?: string;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

const CustomTextField = <TFieldValues extends FieldValues>({
  name,
  control,
  multiple = false,
  value,
  label,
  placeholder = '',
  type = 'text',
  className,
  errorMsg,
  onChange
}: CustomTextFieldProps<TFieldValues>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <FormControl>
            {multiple ? (
              <Textarea
                {...field}
                placeholder={placeholder}
                value={value}
                className={`textarea-class ${className}`}
                rows={4}
                onChange={(e) => {
                  field.onChange(e);
                  if (onChange) onChange(e);
                }}
              />
            ) : (
              <Input
                {...field}
                placeholder={placeholder}
                type={type}
                value={value}
                className={className}
                onChange={(e) => {
                  field.onChange(e);
                  if (onChange) onChange(e);
                }}
              />
            )}
          </FormControl>
          {errorMsg && <FormMessage>{errorMsg}</FormMessage>}
        </FormItem>
      )}
    />
  );
};

export default CustomTextField;
