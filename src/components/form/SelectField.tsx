// components/form/SelectField.tsx
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { StringDecoder } from "node:string_decoder";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";

interface Option {
  value: string;
  label: string;
}

interface SelectFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  options: Option[];
  className?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  labelClassName?: string;
  disabled?: boolean;
}

const SelectField = <T extends FieldValues>({
  name,
  label,
  control,
  options,
  className,
  placeholder = "Select an option",
  onChange,
  labelClassName,
  disabled,
}: SelectFieldProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className={cn("mb-2 font-medium text-xs lg:text-sm text-gray-500", labelClassName)}>{label}</FormLabel>
          )}

          <Select
            onValueChange={(value) => {
              field.onChange(value);
              if (onChange) onChange(value);
            }}
            value={String(field.value)}
            disabled={disabled}
          >
            <FormControl>
              <SelectTrigger
                className={cn(
                  "flex h-auto text-gray-700 px-5 py-2 lg:p-3 w-full text-sm border bg-white ring-offset-white focus-visible:ring-[1px] focus:border-0 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-md border-gray-300",
                  !field.value && "text-gray-400",
                  className,
                )}
              >
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
            </FormControl>

            <SelectContent
              style={{
                overflowY: "auto",
                zIndex: 1500,
              }}
            >
              {options.map((option) => (
                <SelectItem key={option.value} value={option.value} className="font-medium">
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default SelectField;
