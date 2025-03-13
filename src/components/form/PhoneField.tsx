"use client";

import { cn } from "@/lib/utils";
import "intl-tel-input/styles";
import dynamic from "next/dynamic";
import { Control, FieldValues, Path } from "react-hook-form";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";

const IntlTelInput = dynamic(() => import("intl-tel-input/reactWithUtils"), {
  loading: () => <p>...</p>,
});

interface InputFieldProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  control: Control<T>;
  className?: string;
  labelClassName?: string;
}
const PhoneField = <T extends FieldValues>({
  name,
  label,
  labelClassName,
  placeholder,
  control,
  className,
}: InputFieldProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className={cn("mb-2 font-medium text-xs lg:text-base text-grey-500", labelClassName)}>{label}</FormLabel>
          <FormControl>
            <div className="flex gap-2">
              <IntlTelInput
                onChangeNumber={field.onChange}
                inputProps={{
                  placeholder,
                  className: cn(
                    "flex h-auto  placeholder:text-sm px-5 py-2 lg:p-3 w-full text-sm border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-[5px] border-grey-200",
                    className,
                  ),
                }}
                initialValue={field.value}
                initOptions={{
                  initialCountry: "us",
                  containerClass: "w-full",
                }}
              />
            </div>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default PhoneField;
