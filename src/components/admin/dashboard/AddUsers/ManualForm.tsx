import InputField from "@/components/form/InputField";
import PhoneField from "@/components/form/PhoneField";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { cn } from "@/lib/utils";
import { Check, ChevronsUpDown, Loader2, Trash2 } from "lucide-react";
import { Control } from "react-hook-form";
import { FormType } from "./AddStudentManual";

interface Props {
  index: number;
  control: Control<FormType>;
  remove: (index: number) => void;
}

const ManualForm = ({ index, remove, control }: Props) => {
  const { classesWithArms, isLoading } = useClassWithArms();

  console.log({ classesWithArms });
  return (
    <div className="flex gap-3 ">
      <div className="flex-1 bg-grey-100 py-6 px-8 rounded-[10px] space-y-4">
        <div className="flex justify-end font-bold text-sm text-right">Student {index + 1}</div>
        <div className="grid sm:grid-cols-2 gap-x-3 gap-y-4">
          <InputField
            control={control}
            name={`fields.${index}.fullName`}
            placeholder="e.g Oluwafemi Thomas"
            label="Name"
            labelClassName="font-medium text-base text-grey-500 leading-[21.6px] mb-2"
            className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto lg:p-4"
          />
          <InputField
            control={control}
            name={`fields.${index}.email`}
            placeholder="Enter email"
            label="Email"
            labelClassName="font-medium text-base text-grey-500 leading-[21.6px] mb-2"
            className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto lg:p-4"
          />
          <FormField
            name={`fields.${index}.classLevelId`}
            control={control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2 lg:text-sm">
                  Student Class
                </FormLabel>
                {isLoading ? (
                  <Loader2 className="animate-spin" size={14} />
                ) : (
                  <FormControl>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            role="combobox"
                            className="flex justify-between w-full border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                          >
                            <span className={cn("text-grey-400 text-sm", field.value && "text-black")}>
                              {field.value
                                ? classesWithArms?.find((state) => state.armId === field.value)?.armTitle
                                : "Select student class..."}
                            </span>{" "}
                            <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="p-0" style={{ zIndex: 2500 }}>
                        <Command className="w-full">
                          <CommandInput placeholder="Search class..." />
                          <CommandList>
                            <CommandEmpty>No class found.</CommandEmpty>
                            <CommandGroup>
                              {classesWithArms?.map((classArm) => (
                                <CommandItem
                                  key={classArm.armId}
                                  value={classArm.armTitle}
                                  onSelect={() => {
                                    field.onChange(classArm.armId);
                                  }}
                                >
                                  <Check
                                    className={cn("mr-2 h-4 w-4", field.value === classArm.armId ? "opacity-100" : "opacity-0")}
                                  />
                                  {classArm.armTitle}
                                </CommandItem>
                              ))}
                            </CommandGroup>
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                  </FormControl>
                )}
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            name={`fields.${index}.admissionNumber`}
            control={control}
            render={({ field }) => (
              <FormItem>
                <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2 lg:text-sm">
                  Admission Number
                </FormLabel>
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
        </div>
        <div className="grid sm:grid-cols-2 gap-4 bg-white px-4 py-3 rounded-[10px]">
          <InputField
            control={control}
            name={`fields.${index}.parentFullName`}
            placeholder="Enter Parent Full Name"
            label="Parent Full Name"
            labelClassName="font-medium text-base text-grey-500 leading-[21.6px] mb-2"
            className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto lg:p-4"
          />
          <InputField
            control={control}
            name={`fields.${index}.parentEmail`}
            placeholder="Enter email"
            label="Parent Email"
            labelClassName="font-medium text-base text-grey-500 leading-[21.6px] mb-2"
            className="border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto lg:p-4"
          />

          <PhoneField
            name={`fields.${index}.parentPhone`}
            control={control}
            className="border w-full border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 font-medium h-auto lg:text-sm lg:p-4"
            label="Parent Contact"
            labelClassName="font-medium text-base text-grey-500 leading-[21.6px] mb-2 lg:text-sm"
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

export default ManualForm;
