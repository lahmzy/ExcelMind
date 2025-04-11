import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { cn } from "@/lib/utils";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";
import { CustomInput } from "../CustomInput";

interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  control: Control<T>;
  type?: string;
  className?: string;
  labelClassName?: string;
  disabled?: boolean;
  otherProps?: { [key: string]: any };
}

const InputField = <T extends FieldValues>({
  name,
  label,
  placeholder,
  control,
  type = "text",
  className,
  labelClassName,
  disabled,
  otherProps,
}: InputFieldProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && <FormLabel className={cn("font-medium text-xs lg:text-sm text-grey-500", labelClassName)}>{label}</FormLabel>}

          <FormControl>
            <CustomInput
              {...field}
              type={type}
              className={className}
              placeholder={placeholder}
              disabled={disabled}
              {...otherProps}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputField;
