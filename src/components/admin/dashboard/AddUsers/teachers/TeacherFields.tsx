import AutoComplete from "@/components/form/AutoComplete";
import { Button } from "@/components/ui/button";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { cn } from "@/lib/utils";
import { BadgeAlert, Check, ChevronsUpDownIcon, Loader, Plus, Trash2 } from "lucide-react";
import { Control, useFieldArray, useForm } from "react-hook-form";
import ClassListAutoComplete from "../../ClassListAutoComplete";
import { FormType } from "./AddTeacherManual";

interface Props {
  index: number;
  control: Control<FormType>;
  remove: (index: number) => void;
  form: ReturnType<typeof useForm<FormType>>;
}

const TeacherFields = ({ index, control, remove, form }: Props) => {
  const { classesWithArms } = useClassWithArms();
  console.log(form.getValues());
  return (
    <div className="flex gap-3 ">
      <div className="flex-1 bg-grey-100 py-6 px-8 rounded-[10px] space-y-4">
        <div className="flex justify-end font-bold text-sm text-right">Teacher {index + 1}</div>
        <div className="grid sm:grid-cols-2 gap-x-3 gap-y-4">
          <FormField
            name={`fields.${index}.fullName`}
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

          <div>
            <FormField
              name={`fields.${index}.classTeacherFor`}
              control={control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-medium text-base text-grey-500 leading-[21.6px] mb-2">Class Teacher For</FormLabel>
                  <FormControl>
                    <ClassListAutoComplete
                      name={`fields.${index}.classTeacherFor`}
                      defaultValues={field.value}
                      onFieldChange={(val) => field.onChange(val)}
                      className=" bg-white h-full px-5 py-2 lg:p-3"
                      placeholder="e.g. Search Class"
                    />
                    {/* <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant="outline"
                          role="combobox"
                          className="flex justify-between w-full border border-grey-200 rounded-[5px] p-4 bg-white placeholder:text-grey-400 text-base font-medium h-auto"
                        >
                          <span className="text-grey-400 text-sm">
                            {" "}
                            {field.value
                              ? classesWithArms?.find((classLevel) => classLevel.armId === field.value)?.armTitle
                              : "Select class..."}
                          </span>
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
                            {classesWithArms?.map((levels) => (
                              <CommandItem
                                key={levels.armId}
                                value={levels.armId}
                                onSelect={() => {
                                  field.onChange(levels.armId);
                                }}
                              >
                                <Check
                                  className={cn("mr-2 h-4 w-4", field.value === levels.armId ? "opacity-100" : "opacity-0")}
                                />
                                {levels.armTitle}
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        </CommandList>
                      </Command>
                    </PopoverContent>
                  </Popover> */}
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
      </div>
      <div className="flex items-end">
        <Button
          onClick={() => remove(index)}
          type="button"
          className="size-7 p-1 bg-[#DB4A3526] rounded-full flex items-center justify-center"
        >
          <Trash2 color="#DB4A35" size={20} />
        </Button>
      </div>
    </div>
  );
};

export default TeacherFields;

function SubjectClassFields({ index, control, form }: Omit<Props, "remove">) {
  const { append, fields, remove } = useFieldArray({
    control,
    name: `fields.${index}.assignedClasses`,
  });

  const { classLevels, isLoading: isClassesLoading } = useClassLevels();
  const { data, isLoading } = useSchoolSubjects();

  const subjects = data?.map((subject) => ({
    value: subject.id,
    title: subject.subjectName,
  }));

  return (
    <div className="">
      <div className="space-y-3">
        {fields.map((item, i) => (
          <div className="flex gap-4" key={item.id}>
            <div className="flex-1 gap-3 grid sm:grid-cols-2">
              {isClassesLoading ? (
                <Loader className="animate-spin" />
              ) : (
                <div className="sm:grid-cols-2">
                  <FormField
                    name={`fields.${index}.assignedClasses.${i}.classId`}
                    control={control}
                    render={({ field }) => (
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
                                  <span className="text-grey-400 text-sm">
                                    {field.value
                                      ? classLevels?.find((level) => level.id === field.value)?.className
                                      : "Select Class"}
                                  </span>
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
                                    {classLevels?.map((level) => (
                                      <CommandItem
                                        key={level.id}
                                        value={level.id}
                                        onSelect={() => {
                                          field.onChange(level.id);
                                        }}
                                      >
                                        <Check
                                          className={cn("mr-2 h-4 w-4", field.value === level.id ? "opacity-100" : "opacity-0")}
                                        />
                                        {level.className}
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
              )}
              {isLoading ? (
                <Loader className="animate-spin" />
              ) : (
                <div className="">
                  <AutoComplete
                    control={form.control}
                    data={subjects || []}
                    name={`fields.${index}.assignedClasses.${i}.subjectIds`}
                    label="Subject Teaching"
                    placeholder="e.g. Mathematics, English"
                  />
                  {/* <FormField
                    name={`fields.${index}.assignedClasses.${i}.subjectIds`}
                    control={control}
                    render={({ field }) => (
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
                                  <span className="text-grey-400 text-sm">
                                    {field.value
                                      ? data?.find((data) => data.id === field.value)?.subjectName
                                      : "e.g. Mathematics"}
                                  </span>
                                  <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="p-0">
                              <Command className="w-full">
                                <CommandInput placeholder="Search class..." />
                                <CommandList>
                                  <CommandEmpty>No subject found.</CommandEmpty>
                                  <CommandGroup>
                                    {data?.map((level) => (
                                      <CommandItem
                                        key={level.id}
                                        value={level.id}
                                        onSelect={() => {
                                          field.onChange(level.id);
                                        }}
                                      >
                                        <Check
                                          className={cn("mr-2 h-4 w-4", field.value === level.id ? "opacity-100" : "opacity-0")}
                                        />
                                        {level.subjectName}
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
                  /> */}
                </div>
              )}
            </div>
            <div className="flex items-end">
              <Button
                onClick={() => {
                  const classes = form.getValues("fields");
                  const currentField = classes[index].assignedClasses;
                  const updatedClasses = currentField.filter((_, index) => index !== i);
                  form.setValue(`fields.${index}.assignedClasses`, updatedClasses);
                  remove(index);
                }}
                className="size-7 p-1 bg-[#DB4A3526] rounded-full flex items-center justify-center"
                type="button"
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
          onClick={() => append({ classId: "", subjectIds: [] })}
          className="size-[30px] flex justify-center items-center rounded-full bg-primary-blue-100"
        >
          <Plus color="#107FEF" size={14} />
        </Button>
      </div>
    </div>
  );
}
