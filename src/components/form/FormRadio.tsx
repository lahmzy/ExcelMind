import { cn } from "@/lib/utils";
import React from "react";
import { Control, FieldValues, Path } from "react-hook-form";
import { Checkbox } from "../ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";

interface RadioProps<T extends FieldValues> {
  name: Path<T>;
  label: string;
  placeholder?: string;
  control: Control<T>;
  className?: string;
  options: { label: string; Icon?: React.ReactNode; value: string }[];
  checkBoxClassName?: string;
  labelClassName?: string;
}

const FormRadio = <T extends FieldValues>({ control, name, options, labelClassName, checkBoxClassName }: RadioProps<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem className="space-y-3">
          <FormLabel className="mb-2 font-medium text-xs lg:text-sm text-gray-500">Send As</FormLabel>
          <FormControl>
            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex h-full gap-4 justify-start">
              {options.map((item, i) => (
                <FormItem className="flex items-center  space-y-0 relative w-fit h-full" key={i}>
                  <FormControl className="absolute left-0 right-0 opacity-0">
                    <RadioGroupItem value={item.value} />
                  </FormControl>
                  <FormLabel
                    className={cn(
                      "font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]",
                      labelClassName,
                    )}
                  >
                    <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                      {item.Icon}
                      {/* <Image
                        src="/icons/message.svg"
                        alt="message icon"
                        width={16}
                        height={20}
                        className="w-4 h-5 text-yellow-400"
                      /> */}
                      <span className="text-black font-medium">{item.label}</span>
                    </span>
                    <Checkbox
                      checked={field.value === item.value}
                      className={cn(
                        "size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400 checked:bg-primary-300",
                        checkBoxClassName,
                      )}
                    />
                  </FormLabel>
                </FormItem>
              ))}
            </RadioGroup>
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};

export default FormRadio;
