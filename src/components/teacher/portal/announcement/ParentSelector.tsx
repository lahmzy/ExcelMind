"use client";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { cn } from "@/lib/utils";

import { Skeleton } from "@/components/ui/skeleton";
import { useParents } from "@/hooks/graphql/queries/teacher/useParents";
import { useAdminParents } from "@/hooks/graphql/queries/admin/useAdminParents";
import { ArrowRight2 } from "iconsax-react";
import Image from "next/image";
import React, { useMemo, useState } from "react";
import { useFormContext } from "react-hook-form";
import { FormType } from "../../../shared/CreateAnnouncement";

const ParentSelections = ({ 
  setTitle, 
  isAdminContext = false 
}: { 
  setTitle: React.Dispatch<React.SetStateAction<string>>;
  isAdminContext?: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const form = useFormContext<FormType>();
  const { classLevels, isLoading: isClassLoading } = useClassLevels();
  const users = form.watch("targetUserIds");

  const classLevelIds = form.watch("classLevelIds");

  const isAllSelected = classLevelIds.includes("All");

  // Use context-based parent hooks
  const teacherParents = useParents();
  const adminParents = useAdminParents();
  
  // Select the appropriate data source based on context
  const { data, loading: isParentsLoading } = isAdminContext ? adminParents : teacherParents;

  const classes = useMemo(() => {
    return classLevels?.map((item) => ({
      label: item.className,
      value: item.id,
    }));
  }, [classLevels?.length]);

  return (
    <div className="relative">
      <Button
        className="flex justify-between w-full bg-white hover:bg-white px-4 py-3 h-auto"
        type="button"
        onClick={() => {
          setTitle("Parents");
          setOpen(!open);
        }}
      >
        <span className="font-medium text-sm tracking-[0%] text-grey-500">Parents</span>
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
                    <FormField
                      control={form.control}
                      name="classLevelIds"
                      render={() => {
                        return (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0 mb-2">
                            <FormLabel className="font-normal gap-1 flex items-center p-3 border border-grey-200 rounded-[10px]">
                              <span className="flex flex-1  items-center gap-3 min-w-[100px]">
                                <span className="text-black font-medium">All Parents</span>
                              </span>
                              <FormControl>
                                <Checkbox
                                  className="size-4 bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                                  onCheckedChange={(checked) => {
                                    const allParents = data.map((parent) => ({
                                      id: parent.id,
                                      fullName: parent.fullName,
                                    }));

                                    if (checked) {
                                      form.setValue(
                                        "targetUserIds",
                                        Array.from(new Set([...form.getValues("targetUserIds"), ...allParents])),
                                      );
                                    } else {
                                      const usersWithoutParents = users.filter(
                                        (item) => !data.some((parent) => parent.id === item.id),
                                      );
                                      form.setValue("targetUserIds", usersWithoutParents);
                                    }
                                  }}
                                />
                              </FormControl>
                            </FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                    {/* {classes.map((item) => (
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
                    ))} */}
                  </div>
                )}
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="space-y-4  overflow-y-scroll">
            {isParentsLoading ? (
              <div className="space-y-4">
                <Skeleton className="w-full h-16" />
                <Skeleton className="w-full h-16" />
                <Skeleton className="w-full h-16" />
              </div>
            ) : data.length > 0 ? (
              data?.map((item, i) => (
                <FormField
                  key={item.id}
                  control={form.control}
                  name="targetUserIds"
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
                            {/* <p className="font-medium text-xs tracking-[0%] text-grey-500">{ite}</p> */}
                          </div>
                          <FormControl>
                            <Checkbox
                              className="size-4 ml-auto bg-white data-[state=checked]:bg-success-green border-[1.5px] border-grey-400"
                              checked={field.value?.flatMap((item) => item.id).includes(item.id) || isAllSelected}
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
              <p className="text-center text-sm text-black font-medium">No parent found</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default ParentSelections;
