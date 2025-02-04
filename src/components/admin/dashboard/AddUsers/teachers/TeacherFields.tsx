import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { BadgeAlert, Check, ChevronsUpDownIcon, Plus, Trash2 } from "lucide-react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import { FormType } from "./AddTeacherManual";

interface Props {
  index: number;
  control: Control<FormType>;
  remove: (index: number) => void;
  form: ReturnType<typeof useForm<FormType>>;
}
const TeacherFields = ({ index, control, remove, form }: Props) => {
  return (
    <div className="flex gap-3 ">
      <div className="flex-1 bg-grey-100 py-6 px-8 rounded-[10px] space-y-4">
        <div className="flex justify-end font-bold text-sm text-right">Teacher {index + 1}</div>
        <div className="grid gap-x-3 gap-y-4">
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
          <div className="sm:col-span-2">
            <div className="bg-white py-3 px-4 rounded-[5px]">
              <div className="flex gap-3 p-3 bg-[#E1F8F9] mb-3">
                <BadgeAlert color="#08CCD5" size={16} />
                <span className="text-sm leading-[19.07px] text-black">
                  The subject and the class they’re teaching the subject in should appear on the same line
                </span>
              </div>
              <div>
                <SubjectClassFields form={form} control={control} index={index} />
              </div>
            </div>
          </div>
          <FormField
            name={`fields.${index}.classTeacher`}
            control={control}
            render={({}) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Class Teacher For</FormLabel>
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
                          <span className="text-grey-400 text-sm">Select class</span>
                          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
                <FormDescription className="flex gap-3 bg-grey-200 rounded-[5px] p-3">
                  <span>
                    <BadgeAlert className={cn("size-4 text-accent-orange-200")} />
                  </span>
                  <span className="text-sm font-normal leading-[19.07px] text-black">
                    Select None if teacher isn’t a class teacher
                  </span>
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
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

export default TeacherFields;

function SubjectClassFields({ index, control }: Omit<Props, "remove">) {
  const { append, fields, remove } = useFieldArray({
    control,
    name: `fields.${index}.subjects`,
  });
  return (
    <div className="">
      <div className="space-y-3">
        {fields.map((item, i) => (
          <div className="flex gap-4" key={item.id}>
            <div className="flex-1 gap-3 grid sm:grid-cols-2">
              <div className="">
                <FormField
                  name={`fields.${index}.subjects.${i}.subject`}
                  control={control}
                  render={({}) => (
                    <FormItem>
                      <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">
                        Subject Teaching
                      </FormLabel>
                      <FormControl>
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
                                <span className="text-grey-400 text-sm">e.g. Mathematics</span>
                                <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
              </div>
              <div className="sm:grid-cols-2">
                <FormField
                  name={`fields.${index}.subjects.${i}.class`}
                  control={control}
                  render={({}) => (
                    <FormItem>
                      <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Class</FormLabel>
                      <FormControl>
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
                                <span className="text-grey-400 text-sm">Select Class</span>
                                <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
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
              </div>
            </div>
            <div className="flex items-end">
              <Button
                onClick={() => remove(index)}
                className="size-7 p-1 bg-[#DB4A3526] rounded-full flex items-center justify-center"
              >
                <Trash2 color="#DB4A35" size={20} />
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-center mt-3">
        <Button
          type="button"
          onClick={() => append({ class: "", subject: "" })}
          className="size-[30px] flex justify-center items-center rounded-full bg-primary-blue-100"
        >
          <Plus color="#107FEF" size={14} />
        </Button>
      </div>
    </div>
  );
}
