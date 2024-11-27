import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage
} from '@/components/ui/form';
import { FieldValues, FieldPath, Control } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface CustomDropdownProps<TFieldValues extends FieldValues> {
  name: FieldPath<TFieldValues>;
  control: Control<TFieldValues>;
  label: string;
  placeholder?: string;
  value?: string;
  data?: any[];
  type?: string;
  className?: string;
  errorMsg?: string;
  loading?: boolean;
  onChange?: (e: { name: string; value: string; type: string }) => void;
}

const CustomDropdown = <TFieldValues extends FieldValues>({
  name,
  control,
  value,
  label,
  placeholder = '',
  data,
  className,
  errorMsg,
  onChange,
  loading = false
}: CustomDropdownProps<TFieldValues>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <Select
            onValueChange={(selectedValue) => {
              field.onChange(selectedValue); // Update the form state
              loading;
              if (onChange) {
                onChange({
                  name,
                  value: selectedValue,
                  type: 'select'
                });
              }
            }}
            value={value || field.value || undefined}
          >
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>

            <SelectContent>
              {data &&
                Array.isArray(data) &&
                data.map((item, index) => (
                  <SelectItem value={item?._id} key={index}>
                    {item?.name}
                  </SelectItem>
                ))}
            </SelectContent>
          </Select>
          {errorMsg && <FormMessage>{errorMsg}</FormMessage>}
        </FormItem>
      )}
    />
  );
};

export default CustomDropdown;
