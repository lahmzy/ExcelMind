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

  const { classLevels: adminClassLevels, isLoading: isClassLoading } = useClassLevels();
  const { classLevels: teacherClasses, isLoading: isTeacherClassLoading } = useTeacherClassLevels();

  const classArmIds = form.watch("classArmIds");

  console.log(classArmIds, "classArmIds");
  // admin
  const { data: admin_students, loading: isAdminStudentsLoading } = useStudents({ classLevelIds: classArmIds || [] });
  // teacher
  const { data, loading: isStudentsLoading } = useTeacherStudents(classArmIds || []);

  console.log(1, data);
  console.log(admin_students);

  // Create a flat list of class arms with appropriate labels and IDs
  const classArmOptions = useMemo(() => {
    const result = [];
    
    // Process teacher classes
    for (const classLevel of teacherClasses) {
      if (classLevel.classArms && classLevel.classArms.length > 0) {
        // Add each class arm as a separate option
        for (const classArm of classLevel.classArms) {
          result.push({
            label: `${CLASS_MATCH[classLevel.className] || classLevel.className} ${classArm.classArmName}`,
            value: classArm.id, // Use class arm ID which is what we need for assignments
            classLevelId: classLevel.id,
            classArmName: classArm.classArmName
          });
        }
      } else {
        // Fallback for classes without arms
        result.push({
          label: CLASS_MATCH[classLevel.className] || classLevel.className,
          value: classLevel.id,
          classLevelId: classLevel.id,
          classArmName: ""
        });
      }
    }
    
    // Process admin classes (similar approach)
    for (const classLevel of adminClassLevels) {
      if (classLevel.classArms && classLevel.classArms.length > 0) {
        for (const classArm of classLevel.classArms) {
          // Check if this class arm is already included (avoid duplicates)
          if (!result.some(item => item.value === classArm.id)) {
            result.push({
              label: `${CLASS_MATCH[classLevel.className] || classLevel.className} ${classArm.classArmName}`,
              value: classArm.id,
              classLevelId: classLevel.id,
              classArmName: classArm.classArmName
            });
          }
        }
      } else if (!result.some(item => item.value === classLevel.id)) {
        result.push({
          label: CLASS_MATCH[classLevel.className] || classLevel.className,
          value: classLevel.id,
          classLevelId: classLevel.id,
          classArmName: ""
        });
      }
    }
    
    return result;
  }, [adminClassLevels, teacherClasses]);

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
            name="classArmIds"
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
                      name="classArmIds"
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
                                      // If all students checkbox is checked, also select all class arms
                                      const allClassArmIds = classArmOptions.map(option => option.value);
                                      form.setValue("classArmIds", allClassArmIds);
                                      
                                      form.setValue(
                                        "assigneeIds",
                                        Array.from(new Set([...(form.getValues("assigneeIds") ?? []), ...allStudents])),
                                      );
                                    } else {
                                      // Clear all selections
                                      form.setValue("classArmIds", []);
                                      form.setValue("assigneeIds", []);
                                    }
                                  }}
                                />
                              </FormControl>
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                    {/* Select Specific Class Arms */}
                    {classArmOptions.map((item) => (
                      <FormField
                        key={item.value}
                        control={form.control}
                        name="classArmIds"
                        render={({ field }) => {
                          return (
                            <FormItem key={item.value} className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                              <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                                <span className="flex flex-1 items-center gap-3 min-w-[100px]">
                                  <span className="text-black font-medium">{item.label}</span>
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
                                          
                                          // Also select students from this class arm
                                          const classArmStudents = students.filter(
                                            student => student.classLevel?.id === item.classLevelId
                                          ).map(student => ({
                                            id: student.id,
                                            fullName: student.fullName,
                                            classLevel: student.classLevel,
                                          }));
                                          
                                          if (classArmStudents.length > 0) {
                                            const currentStudents = form.getValues("assigneeIds") || [];
                                            form.setValue(
                                              "assigneeIds",
                                              Array.from(new Set([...currentStudents, ...classArmStudents])),
                                            );
                                          }
                                        }
                                      } else {
                                        field.onChange(currentValues.filter((value) => value !== item.value));
                                        
                                        // Optionally remove students from this class arm
                                        // This is commented out because you might want to keep selected students even if class is deselected
                                        /*
                                        const studentsToKeep = form.getValues("assigneeIds").filter(
                                          student => student.classLevel?.id !== item.classLevelId
                                        );
                                        form.setValue("assigneeIds", studentsToKeep);
                                        */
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
          <div className="mt-5">
            <p className="text-xs font-semibold">Select Student(s)</p>

            {isStudentsLoading ? (
              <div className="my-3">
                <div className="flex flex-col gap-3">
                  <div className="flex gap-3 items-center">
                    <Skeleton className="size-7 rounded-full" />
                    <Skeleton className="w-32 h-4" />
                  </div>
                  <div className="flex gap-3 items-center">
                    <Skeleton className="size-7 rounded-full" />
                    <Skeleton className="w-32 h-4" />
                  </div>
                  <div className="flex gap-3 items-center">
                    <Skeleton className="size-7 rounded-full" />
                    <Skeleton className="w-32 h-4" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-3 space-y-[6px]">
                {students.length === 0 && (
                  <div className="flex justify-center items-center py-6">
                    <p className="text-muted-foreground text-sm">No students found</p>
                  </div>
                )}
                {students.map((user: any) => (
                  <FormField
                    key={user.id}
                    control={form.control}
                    name="assigneeIds"
                    render={({ field }) => {
                      const isSelected = field.value?.some((item: any) => item.id === user.id);
                      return (
                        <FormItem key={user.id} className="flex flex-row items-center space-x-3 space-y-0">
                          <FormControl>
                            <Checkbox
                              className="size-4 bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                              checked={isSelected}
                              onCheckedChange={(checked) => {
                                const currentValues = field.value ?? [];
                                if (checked) {
                                  const valueExist = currentValues.find((item: any) => item.id === user.id);
                                  if (!valueExist) {
                                    field.onChange([
                                      ...currentValues,
                                      {
                                        id: user.id,
                                        fullName: user.fullName,
                                        classLevel: user.classLevel,
                                      },
                                    ]);
                                  }
                                } else {
                                  field.onChange(currentValues.filter((value: any) => value.id !== user.id));
                                }
                              }}
                            />
                          </FormControl>
                          <FormLabel className="flex items-center gap-2 font-normal cursor-pointer">
                            <div className="size-6 rounded-full overflow-hidden">
                              {user.avatarUrl ? (
                                <Image
                                  src={user.avatarUrl}
                                  alt={user.firstName}
                                  width={24}
                                  height={24}
                                  className="size-full object-cover"
                                />
                              ) : (
                                <div className="size-full bg-gray-200 flex items-center justify-center">
                                  <span className="text-[8px] font-medium">{user.firstName?.charAt(0)}</span>
                                </div>
                              )}
                            </div>
                            <span className="text-grey-700 text-sm">
                              {user.fullName}{" "}
                              <span className="text-muted-foreground text-xs font-light">
                                ({user.classLevel?.className} {user.classLevel?.classArmName})
                              </span>
                            </span>
                          </FormLabel>
                        </FormItem>
                      );
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentAssignees;
