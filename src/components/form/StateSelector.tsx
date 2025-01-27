import React from "react";
import {
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "../ui/form";
import { Popover, PopoverTrigger, PopoverContent } from "../ui/popover";
import { Button } from "../ui/button";
import {
  Command,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "../ui/command";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Control, FieldValues, Path } from "react-hook-form";

interface State {
  name: string;
  isoCode: string;
}

interface StateSelectorProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  states: State[];
  control: Control<T>;
  placeholder?: string;
  disabled?: boolean;
}

const StateSelector = <T extends FieldValues>({
  name,
  label,
  states,
  control,
  placeholder = "Select state...",
  disabled = false,
}: StateSelectorProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-grey-500">
            {label}
          </FormLabel>
          <Popover>
            <PopoverTrigger asChild>
              <FormControl>
                <Button
                  variant="outline"
                  role="combobox"
                  className={cn(
                    "flex h-auto justify-between p-3 w-full border bg-background ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-grey-400 text-grey-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 font-medium text-base rounded-[5px] border-grey-200"
                  )}
                  disabled={disabled}
                >
                  <span>
                    {field.value
                      ? states.find((state) => state.name === field.value)?.name
                      : placeholder}
                  </span>
                  <ChevronDown className="ml-2 h-4 w-4 shrink-0" />
                </Button>
              </FormControl>
            </PopoverTrigger>
            <PopoverContent className="p-0">
              <Command>
                <CommandInput
                  placeholder={`Search ${label.toLowerCase()}...`}
                />
                <CommandList>
                  <CommandEmpty>No state found.</CommandEmpty>
                  <CommandGroup>
                    {states.map((state) => (
                      <CommandItem
                        key={state.isoCode}
                        value={state.name}
                        onSelect={() => {
                          field.onChange(state.name); // Set the field value in React Hook Form
                        }}
                      >
                        <Check
                          className={cn(
                            "mr-2 h-4 w-4",
                            field.value === state.name
                              ? "opacity-100"
                              : "opacity-0"
                          )}
                        />
                        {state.name}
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

export default StateSelector;
