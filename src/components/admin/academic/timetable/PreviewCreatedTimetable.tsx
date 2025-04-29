"use client";
import CustomSelect from "@/components/select/CustomSelect";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useAdminTimetables } from "@/hooks/graphql/queries/admin/academics/timetable/useAdminTimetable";
import { ClassLevel, useClassLevels } from "@/hooks/graphql/queries/admin/useClassLevels";
import { sortTableByDaysOfTheWeek } from "@/lib/utils";
import { Calendar2 } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const PreviewCreatedTimetable = () => {
  const [selectedArm, setSelectedArm] = useState("");
  const [currentClass, setCurrentClass] = useState<ClassLevel | null>(null);
  const { classLevels, isLoading: classesLoading } = useClassLevels();

  const searchParams = useSearchParams();

  const classId = searchParams.get("class");

  const { data, isLoading } = useAdminTimetables({ classArmId: selectedArm });

  const daysOnly = sortTableByDaysOfTheWeek(data?.[0]?.days || []).flatMap((item) => item.day);

  const timePeriods =
    data?.[0].days?.[0]?.periods.flatMap(
      (val) => `${moment(val.startTime, "HH:mm").format("hh:mm A")} - ${moment(val.endTime, "HH:mm").format("hh:mm A")}`,
    ) || [];

  useEffect(() => {
    if (currentClass) {
      setSelectedArm(currentClass.classArms?.[0].id || "");
    }
  }, [currentClass?.id]);

  console.log({ selectedArm });

  useEffect(() => {
    if (classLevels) {
      setCurrentClass(classLevels.find((item) => item.id === classId) || null);
      console.log(
        "number 40",
        classLevels.find((item) => item.id === classId),
      );
    }
  }, [classLevels?.length]);

  const currentTimetable = data?.[0];

  if (isLoading || classesLoading) {
    return (
      <div className="grid-cols-6 gap-4 grid pt-10 bg-[#FBFDFE] px-4 rounded-[10px]">
        {[...Array(42)].fill("i").map((_, i) => (
          <Skeleton key={`skeleton-${i}`} className="h-28  w-full" />
        ))}
      </div>
    );
  }

  if (!currentTimetable) {
    return (
      <div className="space-y-4">
        <div className="flex gap-4">
          <CustomSelect
            wrapperClassName="bg-white"
            label={`Class: ${currentClass?.className || ""}`}
            options={
              currentClass?.classArms?.map((item) => ({
                label: item.classArmName,
                value: item.id,
              })) || []
            }
            onChange={(e) => setSelectedArm(e.target.value)}
            value={selectedArm}
          />
        </div>
        <main className="bg-grey-100 rounded-[20px] min-h-[70vh]">
          <div className="grid place-items-center min-h-[70vh] ">
            <div className="flex flex-col justify-center items-center w-[304px] m-auto">
              <Calendar2 size={24} color="#8999A9" />
              <p className="mt-2 mb-6 text-grey-400">No timetable created yet</p>
            </div>
          </div>
        </main>
      </div>
    );
  }
  return (
    <div className="space-y-4">
      <div className="flex gap-4">
        <CustomSelect
          wrapperClassName="bg-white"
          label={`Class: ${currentClass?.className || ""}`}
          options={
            currentClass?.classArms?.map((item) => ({
              label: item.classArmName,
              value: item.id,
            })) || []
          }
          onChange={(e) => setSelectedArm(e.target.value)}
          value={selectedArm}
        />
      </div>
      <ScrollArea className=" whitespace-nowrap rounded-md">
        <div className="rounded-[10px] bg-[#FBFDFE] p-6 min-w-[1240px]">
          {/* Days of the week */}
          <div
            className="grid bg-[#FBFDFE] rounded-[10px]"
            style={{
              gridTemplateColumns: `repeat(${daysOnly.length + 1}, 1fr)`,
            }}
          >
            <div className="py-3" role="time column">
              <p className="text-center w-[165px] font-bold text-sm uppercase text-black"></p>
            </div>
            {daysOnly?.map((day, i) => (
              <div className="py-3 " key={i}>
                <p className="text-center w-[165px] font-bold text-sm uppercase text-grey-500">{day}</p>
              </div>
            ))}
          </div>
          {/* Body */}
          <div
            className="bg-[#FBFDFE] grid"
            style={{
              gridTemplateColumns: `repeat(${daysOnly.length + 1}, 1fr)`,
            }}
          >
            {/* Time Column */}
            <div
              className="grid"
              style={{
                gridTemplateRows: `repeat(${timePeriods?.length}, 1fr}`,
              }}
            >
              {timePeriods.map((item) => (
                <div className="py-3 flex items-center justify-center min-h-[89px]" key={item}>
                  <p className="text-center font-bold text-sm text-grey-500">{item}</p>
                </div>
              ))}
            </div>
            {/* Day Period Column */}
            {sortTableByDaysOfTheWeek(currentTimetable?.days || [])?.map((period, i) => (
              <div className="" key={period.id}>
                {period?.periods?.map((item, index) => (
                  <div className="py-3  px-4" key={index + 1}>
                    <TeacherSubjectSelector teacher={item?.teacher?.fullName || ""} subject={item?.subject?.subjectName || ""} />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
};

export default PreviewCreatedTimetable;

function TeacherSubjectSelector({ teacher, subject }: { teacher: string; subject: string }) {
  return (
    <div className="border-[0.5px] w-[165px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2 min-h-[69px]">
      <div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <p className="font-bold text-sm text-black border-none line-clamp-1">{subject}</p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-bold text-sm text-black border-none">{subject}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <p className="text-xs text-grey-500 w-fit border-[#F2F5F899] line-clamp-1">{teacher}</p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs text-grey-500 w-fit border-[#F2F5F899]">{teacher}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
