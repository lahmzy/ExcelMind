import { InputFieldProps } from "@/app/lib/types";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import { FieldValues } from "react-hook-form";
import { Button } from "../ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "../ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";

type Data = {
  [key: string]: any;
  name: string;
  value: string;
};

interface Props<T extends FieldValues = FieldValues> extends InputFieldProps<T> {
  data: Data[];
}

const ComboBox = <T extends FieldValues>({ control, name, data, className, label, labelClassName, placeholder }: Props<T>) => {
  const [open, setOpen] = useState(false);
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          {label && (
            <FormLabel className={cn("mb-2 font-medium text-xs lg:text-base text-grey-500", labelClassName)}>{label}</FormLabel>
          )}
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn(
                    "flex h-auto justify-between py-2 text-sm lg:p-4 w-full border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium lg:text-base rounded-[5px] border-grey-200",
                    className,
                  )}
                >
                  <span className={cn("text-black text-wrap", !field.value && "text-grey-400")}>
                    {field.value ? data?.find((item) => item.name === field.value)?.name : placeholder}
                  </span>
                  <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="p-0 w-full">
              <Command>
                <CommandInput placeholder={placeholder} />
                <CommandList>
                  <CommandEmpty>No item found.</CommandEmpty>
                  <CommandGroup>
                    {data?.map((data) => (
                      <CommandItem
                        key={data.value}
                        value={data.name}
                        onSelect={(e) => {
                          field.onChange(e);
                          setOpen(false);
                        }}
                      >
                        <Check className={cn("mr-2 h-4 w-4", field.value === data.name ? "opacity-100" : "opacity-0")} />
                        {data.name}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default ComboBox;
