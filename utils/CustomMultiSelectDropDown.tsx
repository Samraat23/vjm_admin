import React from 'react';
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { FieldValues, FieldPath, Control } from 'react-hook-form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CustomDropdownProps<TFieldValues extends FieldValues> {
  name: FieldPath<TFieldValues>;
  control?: Control<TFieldValues>;
  label: string;
  placeholder?: string; // Placeholder for the dropdown
  value?: string[]; // Current value of the dropdown (array for multi-selection)
  defaultValue?: string[]; // Default value for the dropdown
  data?: any[]; // Data for dropdown options
  type?: string;
  className?: string;
  errorMsg?: string;
  loading?: boolean;
  onChange?: (e: { name: string; value: string[]; type: string }) => void;
}

const CustomMultiSelectDropDown = <TFieldValues extends FieldValues>({
  name,
  control,
  value = [],
  label,
  placeholder = '',
  defaultValue = [],
  data,
  className,
  errorMsg,
  onChange,
  loading = false,
}: CustomDropdownProps<TFieldValues>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <Select
            multiple // Enable multi-selection
            onValueChange={(selectedValues) => {
              field.onChange(selectedValues); // Update the form state
              if (onChange) {
                onChange({
                  name,
                  value: selectedValues,
                  type: 'select',
                });
              }
            }}
            value={value.length > 0 ? value : field.value || defaultValue} // Prioritize props, then form state, then defaultValue
          >
            <FormControl>
              <SelectTrigger>
                <SelectValue
                  placeholder={placeholder || 'Select options'}
                  renderValue={(selected) =>
                    selected && Array.isArray(selected)
                      ? selected
                          .map((id) => {
                            const item = data?.find((obj) => obj._id === id);
                            return item ? item.name : null;
                          })
                          .filter(Boolean)
                          .join(', ')
                      : placeholder
                  }
                />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {data &&
                Array.isArray(data) &&
                data.map((item) => (
                  <SelectItem value={item._id} key={item._id}>
                    {item.name}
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

export default CustomMultiSelectDropDown;
