import React, { useMemo, useState } from "react";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { CheckIcon } from "lucide-react";

interface DropdownOption {
  label: string;
  value: string;
}

interface CustomMultiSelectDropDownProps {
  label: string;
  name: string;
  placeholder: string;
  value: string | null;
  data: DropdownOption[];
  onChange: (selectedValues: string) => void;
  errorMsg?: string;
  className?: string;
}

const CustomMultiSelectDropDown: React.FC<CustomMultiSelectDropDownProps> = ({
  label,
  name,
  placeholder,
  value,
  data,
  onChange,
  errorMsg,
  className,
}) => {
  const [open, setOpen] = useState(false);

  const selectedValuesSet = useMemo(() => {
    if (!value) return new Set<string>();
    return new Set(value.split(","));
  }, [value]);

  const handleSelect = (val: string) => {
    const newSet = new Set(selectedValuesSet);
    if (newSet.has(val)) {
      newSet.delete(val);
    } else {
      newSet.add(val);
    }
    onChange(Array.from(newSet).join(","));
  };

  return (
    <FormField
      name={name}
      render={() => (
        <FormItem className={className}>
          <FormLabel>{label}</FormLabel>
          <Select
            open={open}
            onOpenChange={setOpen}
            onValueChange={(selectedValue) => handleSelect(selectedValue)} // Handle value changes here
          >
            <FormControl>
              <SelectTrigger className="border-dashed">
                <SelectValue placeholder={placeholder || "Select options"}>
                  {selectedValuesSet.size > 0
                    ? Array.from(selectedValuesSet)
                        .map(
                          (selectedValue) =>
                            data.find((option) => option.value === selectedValue)
                              ?.label
                        )
                        .join(", ")
                    : placeholder || "Select options"}
                </SelectValue>
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              {data.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                  className="flex items-center"
                >
                  <div
                    className={cn(
                      "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
                      selectedValuesSet.has(option.value)
                        ? "bg-primary text-primary-foreground"
                        : "opacity-50 [&_svg]:invisible"
                    )}
                  >
                    <CheckIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <span>{option.label}</span>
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
