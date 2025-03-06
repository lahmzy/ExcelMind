"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { Student, useStudents } from "@/hooks/graphql/queries/teacher/useStudents";
import { cn } from "@/lib/utils";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";

function SelectItem({
  student,
  index,
  students,
  setStudents,
}: {
  student: Student;
  index: string;
  students: Set<string>;
  setStudents: React.Dispatch<React.SetStateAction<Set<string>>>;
}) {
  const [isSelected, setIsSelected] = useState(students.has(index));

  function toggleSelection() {
    setIsSelected(!isSelected);
    if (isSelected) {
      students.delete(index);
      const result = new Set(students);
      setStudents(result);
    } else {
      setStudents(new Set(students).add(index));
    }
  }
  return (
    <div
      onClick={toggleSelection}
      className={cn("flex items-center gap-4 py-[7.5px] px-2", isSelected && "bg-primary-blue-100 rounded")}
    >
      <Image
        src={student?.avatarUrl || "/images/user.png"}
        alt="user profile"
        width={40}
        height={40}
        className="size-10 rounded-full"
      />
      <div className="">
        <p className="font-medium text-black text-sm tracking-[0%] mb-1">{student?.fullName || ""}</p>
        <p className="font-medium text-xs tracking-[0%] text-grey-500">{student?.classLevel?.className}</p>
      </div>
      {isSelected && (
        <div className="ml-auto">
          <Image src="/icons/checkbox.svg" alt="check" width={20} height={20} />
        </div>
      )}
    </div>
  );
}

const Selections = ({ setTitle }: { setTitle: React.Dispatch<React.SetStateAction<string>> }) => {
  const [open, setOpen] = useState(false);
  const [choice, setChoice] = useState("all");
  const [students, setStudents] = useState(new Set<string>());
  const form = useFormContext();

  const { classLevels, isLoading } = useClassLevels();
  const { data } = useStudents();

  console.log(data);

  const classes = useMemo(() => {
    return classLevels?.map((item) => ({
      label: item.className,
      value: item.id,
    }));
  }, [classLevels?.length]);

  const classLevelIds = form.watch("classLevelIds");

  // const students = useMemo(() => {}, [classLevelIds]);

  return (
    <div className="relative">
      <Button
        className="flex justify-between w-full bg-white hover:bg-white px-4 py-3 h-auto"
        type="button"
        onClick={() => {
          setTitle("Students");
          setOpen(!open);
        }}
      >
        <span className="font-medium text-sm tracking-[0%] text-grey-500">Student</span>
        <ArrowRight2 size={24} color="#566676" className={cn(open && "rotate-90 transition-all duration-200")} />
      </Button>
      {open && (
        <div className=" bg-white z-30 px-2 pb-4">
          <FormField
            control={form.control}
            name="classLevelIds"
            render={() => (
              <FormItem>
                <div className="flex gap-4 flex-wrap">
                  <FormField
                    key="all"
                    control={form.control}
                    name="classLevelIds"
                    render={({ field }) => {
                      return (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                          <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                            <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                              <span className="text-black font-medium">All Students</span>
                            </span>
                            <FormControl>
                              <Checkbox
                                className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400"
                                checked={field.value === "all"}
                                onCheckedChange={(checked) => {
                                  const currentValues = [...(field.value || [])];
                                  if (checked) {
                                    field.onChange(data?.flatMap((item) => item.fullName));
                                  } else {
                                    field.onChange([]);
                                  }
                                }}
                              />
                            </FormControl>
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                  {classes.map((item) => (
                    <FormField
                      key={item.value}
                      control={form.control}
                      name="classLevelIds"
                      render={({ field }) => {
                        return (
                          <FormItem key={item.value} className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                            <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                              <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                                <span className="text-black font-medium">{item.label}</span>
                              </span>
                              <FormControl>
                                <Checkbox
                                  className="size-4 bg-white data-[state=checked]:bg-primary-blue-300 border-[1.5px] border-grey-400"
                                  checked={field.value?.includes(item.value)}
                                  onCheckedChange={(checked) => {
                                    const currentValues = [...(field.value || [])];
                                    if (checked) {
                                      field.onChange([...currentValues, item.value]);
                                    } else {
                                      field.onChange([currentValues.filter((value) => value !== item.value)]);
                                    }
                                  }}
                                />
                              </FormControl>
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="space-y-4  overflow-y-scroll">
            {data?.map((item, i) => (
              <SelectItem student={item} index={String(i)} setStudents={setStudents} students={students} key={i} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Selections;
