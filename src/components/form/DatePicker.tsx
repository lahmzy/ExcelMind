// components/form/DatePicker.tsx
import { Calendar } from "@/components/ui/calendar";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";

interface DatePickerProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  className?: string;
  placeholder?: string;
  disabled?: boolean;
}

const DatePicker = <T extends FieldValues>({
  name,
  label,
  control,
  className,
  placeholder = "Pick a date",
  disabled = false,
}: DatePickerProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          {label && <FormLabel className="font-medium text-xs lg:text-sm text-gray-500">{label}</FormLabel>}
          <div className="flex-1">
            <Popover>
              <PopoverTrigger asChild>
                <FormControl>
                  <button
                    type="button"
                    disabled={disabled}
                    className={cn(
                      "flex flex-1 h-auto  items-center text-left font-medium text-black placeholder:text-grey-400 px-5 py-2 lg:p-3 w-full text-sm border bg-white ring-offset-white border-grey-200 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:text-base rounded-md border-gray-300",
                      !field.value && "text-grey-400",
                      className,
                    )}
                  >
                    {field.value ? format(field.value, "MM/dd/yyyy") : <span>{placeholder}</span>}
                    <CalendarIcon className="ml-auto h-4 w-4 text-gray-500 shrink-0" />
                  </button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className="w-auto h-[360px]  p-0" align="start" style={{ zIndex: 3500 }}>
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={field.onChange}
                  disabled={disabled}
                  initialFocus
                  className="rounded-md border shadow-sm h-full"
                />
              </PopoverContent>
            </Popover>
          </div>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default DatePicker;
