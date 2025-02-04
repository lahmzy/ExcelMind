import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Trash2 } from "lucide-react";
import { Control } from "react-hook-form";
import { FormType } from "./AddStudentManual";

interface Props {
  index: number;
  control: Control<FormType>;
  remove: (index: number) => void;
}

const ManualForm = ({ index, remove, control }: Props) => {
  return (
    <div className="flex gap-3 ">
      <div className="flex-1 bg-grey-100 py-6 px-8 rounded-[10px] space-y-4">
        <div className="flex justify-end font-bold text-sm text-right">Student {index + 1}</div>
        <div className="grid sm:grid-cols-2 gap-x-3 gap-y-4">
          <FormField
            name={`fields.${index}.name`}
            control={control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Name</FormLabel>
                <FormControl>
                  <Input
                    className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                    {...field}
                    placeholder="e.g Oluwafemi Thomas"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name={`fields.${index}.email`}
            control={control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Email</FormLabel>
                <FormControl>
                  <Input
                    className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                    type="email"
                    {...field}
                    placeholder="Enter email"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name={`fields.${index}.class`}
            control={control}
            render={({}) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Student Class</FormLabel>
                <FormControl>
                  {/* <Input
										className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
										{...field}
									/> */}
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="flex justify-between w-full border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                        >
                          {/* {field.value
															? states?.find(
																	(state) => state.name === field.value
															  )?.name
															: "Select state..."} */}
                          <span className="text-grey-400 text-sm">Select student class</span>
                          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="p-0">
                      <Command className="w-full">
                        <CommandInput placeholder="Search class..." />
                        <CommandList>
                          <CommandEmpty>No class found.</CommandEmpty>
                          <CommandGroup>
                            {[]?.map((state) => (
                              <CommandItem
                                key={state}
                                // value={state.name}
                                // onSelect={() => {
                                // 	form.setValue("state", state.name);
                                // }}
                              >
                                <Check
                                  className={cn(
                                    "mr-2 h-4 w-4",
                                    // field.value === state.name
                                    // 	? "opacity-100"
                                    // 	: "opacity-0"
                                  )}
                                />
                                {/* {state.name} */}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            name={`fields.${index}.admissionNumber`}
            control={control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Admission Number</FormLabel>
                <FormControl>
                  <Input
                    className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                    {...field}
                    placeholder="Admission Number"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="sm:grid-cols-2">
            <FormField
              name={`fields.${index}.admissionNumber`}
              control={control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Parent Contact</FormLabel>
                  <FormControl>
                    <Input
                      className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>
      </div>
      <div className="flex items-end">
        <Button onClick={() => remove(index)} className="size-7 p-1 bg-[#DB4A3526] rounded-full flex items-center justify-center">
          <Trash2 color="#DB4A35" size={20} />
        </Button>
      </div>
    </div>
  );
};

export default ManualForm;
