import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { CustomInput } from "../CustomInput";

interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  control: Control<T>;
  type?: string;
  className?: string;
}

const InputField = <T extends FieldValues>({
  name,
  label,
  placeholder,
  control,
  type = "text",
  className,
}: InputFieldProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-grey-500">
              {label}
            </FormLabel>
          )}

          <FormControl>
            <CustomInput
              {...field}
              type={type}
              className={className}
              placeholder={placeholder}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default InputField;
