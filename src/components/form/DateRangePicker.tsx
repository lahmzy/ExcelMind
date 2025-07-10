// components/form/DatePicker.tsx
import { Calendar } from "@/components/ui/calendar";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { formatDate } from "date-fns";
import { Calendar as Calendar1 } from "iconsax-react";
import { useState } from "react";
import { DayPicker } from "react-day-picker";
import { Control, FieldValues, Path } from "react-hook-form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

type CalendarProps = React.ComponentProps<typeof DayPicker>;

type DatePickerProps<T extends FieldValues> = CalendarProps & {
  name: Path<T>;
  label?: string;
  control: Control<T>;
  className?: string;
  placeholder?: string;
  popoverdDisabled?: boolean;
};

const DateRangePicker = <T extends FieldValues>({
  name,
  label,
  control,
  className,
  placeholder = "Pick a date",
  disabled = false,
  popoverdDisabled= false,
  ...rest
}: DatePickerProps<T>) => {
  const [open, setOpen] = useState(false);

  const [dropdown, setDropdown] = useState<React.ComponentProps<typeof Calendar>["captionLayout"]>("dropdown");
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="flex flex-col">
          {label && <FormLabel className="font-medium text-xs lg:text-sm text-gray-500">{label}</FormLabel>}
          <div className="">
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger disabled={popoverdDisabled} asChild>
                <FormControl>
                  <button
                    type="button"
                    disabled={popoverdDisabled}
                    className={cn(
                      "flex flex-1 h-auto  items-center text-left font-medium text-gray-700 placeholder:text-gray-400 px-5 py-2 lg:p-3 w-full text-sm border bg-white ring-offset-white border-grey-200 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 lg:text-base rounded-md border-gray-300",
                      !field.value && "text-gray-400",
                      className,
                    )}
                  >
                    {field.value?.from ? (
                      field.value.to ? (
                        <>{`${formatDate(field?.value.from, "LLL dd, y")} - ${formatDate(field?.value.to, "LLL dd, y")}`}</>
                      ) : (
                        <>{formatDate(field?.value.from, "LLL dd, y")}</>
                      )
                    ) : (
                      <span>Date from - Date to</span>
                    )}

                    <Calendar1 size={14} color="#8999A9" className="ml-auto text-gray-500 shrink-0" />
                  </button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent
                onInteractOutside={(event) => {
                  // Only allow closing if both from and to are selected
                  if (field.value?.from && !field.value?.to) {
                    event.preventDefault();
                  } else {
                    setOpen(false);
                  }
                }}
                className="w-auto sm:min-w-[300px] h-[360px]  p-0"
                align="start"
              >
                <Calendar
                  {...rest}
                  mode="range"
                  initialFocus
                  defaultMonth={field?.value?.from}
                  onSelect={(range) => {
                    field.onChange(range);
                  }}
                  selected={field.value}
                  disabled={disabled}
                  className="rounded-md border shadow-sm h-full w-full"
                  classNames={{
                    day_range_start: "bg-primary-blue-200 !rounded-full",
                    day_range_end: "bg-primary-blue-200 hover:bg-primary-blue-200 !rounded-full ",
                    // day_range_middle
                  }}
                  captionLayout={dropdown}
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

export default DateRangePicker;
