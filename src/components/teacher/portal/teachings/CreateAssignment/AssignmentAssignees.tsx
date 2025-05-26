"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { useTeacherStudents } from "@/hooks/graphql/queries/teacher/useTeacherStudents";
import { CLASS_MATCH, cn } from "@/lib/utils";

import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudents } from "@/hooks/graphql/queries/admin/useStudents";
import { useTeacherClassLevels } from "@/hooks/graphql/queries/teacher/useTeacherClassLevels";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { AssignmentFormType } from "./AssignmentMain";

const AssignmentAssignees = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button className="w-full flex bg-white text-black h-auto hover:bg-white items-center justify-between text-start p-2 lg:p-3 rounded border border-grey-200">
          {title || "Select Recipient"}
          <ArrowRight2 size={16} color="#302F37" className={cn(open && "rotate-90 transition-all duration-200")} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className="w-[678px] space-y-4 relative overflow-y-auto max-h-[300px]"
        style={{
          overflowY: "auto",
          zIndex: 1500,
        }}
      >
        <UserList setTitle={setTitle} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

const UserList = ({ setTitle }: { setTitle: React.Dispatch<React.SetStateAction<string>> }) => {
  const [open, setOpen] = useState(false);
  const form = useFormContext<AssignmentFormType>();

  const { classLevels, isLoading: isClassLoading } = useClassLevels();
  const { classLevels: teacherClasses, isLoading: isTeacherClassLoading } = useTeacherClassLevels();

  const classLevelIds = form.watch("classLevelIds");
  const users = form.watch("assigneeIds");

  console.log(classLevelIds, "classLevelIds");
  // admin
  const { data: admin_students, loading: isAdminStudentsLoading } = useStudents({ classLevelIds: classLevelIds || [] });
  // teacher
  const { data, loading: isStudentsLoading } = useTeacherStudents(classLevelIds || []);

  console.log(admin_students,data)
 
  const classes = useMemo(() => {

    const combinedClasses = [...teacherClasses, ...classLevels];

    return combinedClasses?.map((item) => ({
      label: item.className,
      value: item.id,
    }));
  }, [ classLevels, teacherClasses]);



  const students = [...admin_students, ...data];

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
                {isClassLoading ? (
                  <div className="flex gap-4 flex-wrap mb-4">
                    <Skeleton className="w-[125px] h-10" />
                    <Skeleton className="w-[125px] h-10" />
                    <Skeleton className="w-[125px] h-10" />
                  </div>
                ) : (
                  <div className="flex gap-4 flex-wrap">
                    {/* Select all */}
                    <FormField
                      control={form.control}
                      name="classLevelIds"
                      render={() => {
                        return (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                            <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                              <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                                <span className="text-black font-medium">All Students</span>
                              </span>
                              <FormControl>
                                <Checkbox
                                  className="size-4 bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                                  onCheckedChange={(checked) => {
                                    const allStudents = students.map((student) => ({
                                      id: student.id,
                                      fullName: student.fullName,
                                      classLevel: student.classLevel,
                                    }));

                                    if (checked) {
                                      form.setValue(
                                        "assigneeIds",
                                        Array.from(new Set([...(form.getValues("assigneeIds") ?? []), ...allStudents])),
                                      );
                                    } else {
                                      const usersWithoutParents = users?.filter(
                                        (item) => !students.some((parent) => parent.id === item.id),
                                      );
                                      form.setValue("assigneeIds", usersWithoutParents);
                                    }
                                  }}
                                />
                              </FormControl>
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                    {/* Select Specific */}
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
                                  <span className="text-black font-medium">{CLASS_MATCH[item.label]}</span>
                                </span>
                                <FormControl>
                                  <Checkbox
                                    className="size-4 bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                                    checked={field.value?.includes(item.value)}
                                    onCheckedChange={(checked) => {
                                      const currentValues = [...(field.value || [])];
                                      if (checked) {
                                        const valueExist = currentValues.find((currItem) => currItem === item.value);
                                        if (!valueExist) {
                                          field.onChange([...currentValues, item.value]);
                                        }
                                      } else {
                                        field.onChange(currentValues.filter((value) => value !== item.value));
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
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          {/* student list */}
          <div className="space-y-4  overflow-y-scroll">
            {isStudentsLoading || isAdminStudentsLoading ? (
              <div className="space-y-4">
                <Skeleton className="w-full h-16" />
                <Skeleton className="w-full h-16" />
                <Skeleton className="w-full h-16" />
              </div>
            ) : students.length > 0 ? (
              students?.map((item, i) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="assigneeIds"
                  render={({ field }) => {
                    return (
                      <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0 mb-2 ">
                        <FormLabel
                          className={cn(
                            "font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px] w-full",
                            field.value?.flatMap((item) => item.id).includes(item.id) && "bg-primary-blue-100",
                          )}
                        >
                          <Image
                            src={item?.avatarUrl || "/images/user.png"}
                            alt="user profile"
                            width={40}
                            height={40}
                            className="size-10 rounded-full"
                          />
                          <div className="">
                            <p className="font-medium text-black text-sm tracking-[0%] mb-1">{item?.fullName || ""}</p>
                            <p className="font-medium text-xs tracking-[0%] text-grey-500">{item?.classLevel?.className}</p>
                          </div>
                          {/* {isSelected && (
                            <div className="ml-auto">
                              <Image src="/icons/checkbox.svg" alt="check" width={20} height={20} />
                            </div>
                          )} */}
                          <FormControl>
                            <Checkbox
                              className="size-4 ml-auto bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                              checked={field.value?.flatMap((item) => item.id).includes(item.id)}
                              onCheckedChange={(checked) => {
                                const currentValues = [...(field.value || [])];
                                if (checked) {
                                  const valueExist = currentValues.find((currItem) => currItem.id === item.id);
                                  if (!valueExist) {
                                    field.onChange([...currentValues, item]);
                                  }
                                } else {
                                  field.onChange(currentValues.filter((value) => value.id !== item.id));
                                }
                              }}
                            />
                          </FormControl>
                        </FormLabel>
                      </FormItem>
                    );
                  }}
                />
              ))
            ) : (
              <p className="text-center text-sm text-black font-medium">No student found</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentAssignees;
