"use client";

import { formatClassName } from "@/components/admin/setup-forms/ClassForm";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import useAssessmentTimetable, { ResponseData } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetable";
import { useAssessmentTimetableStructure } from "@/hooks/graphql/queries/admin/academics/timetable/useAssessmentTimetableStructure";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { cn } from "@/lib/utils";
import { ArrowLeft2, ArrowRight2, Calendar } from "iconsax-react";
import moment from "moment";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const PreviewAssessmentTimetable = () => {
  const searchParams = useSearchParams();
  const structureId = searchParams.get("id");

  const { data, isLoading } = useAssessmentTimetableStructure();

  const { classesWithArms, isLoading: isClassLevelLoading } = useClassWithArms();

  const [currentWeekIndex, setCurrentWeekIndex] = useState(0);

  const [classes, setClasses] = useState<{ className: string; id: string }[]>([]);
  const [timetableClassFilter, setTimetableClassFilter] = useState("");

  const { data: timetable, loading } = useAssessmentTimetable({
    assessmentTimetableStructureId: structureId as string,
  });

  const assessmentStructure = data?.find((item) => item.id === structureId);

  useEffect(() => {
    let tempVal: { className: string; id: string }[] = [];

    if (assessmentStructure && assessmentStructure?.classes?.length > 0) {
      tempVal = assessmentStructure?.classes.map((item) => ({
        className: item.className,
        id: classesWithArms?.find((cls) => formatClassName(cls.className) === item.className)?.classId || "",
      }));
    } else if (classesWithArms?.length > 0) {
      tempVal = classesWithArms?.map((item) => ({
        className: item.formattedClassName,
        id: item.classId,
      }));
    }
    if (tempVal && tempVal.length > 0) {
      setTimetableClassFilter(tempVal[0].id);
      setClasses(tempVal);
    }
  }, [classesWithArms, assessmentStructure?.classes]);

  const classAssessmentTimetable = timetable?.find((item) => item.classId === timetableClassFilter);

  const divideDateRangeIntoWeeks = (startDate: string, endDate: string) => {
    const start = moment(startDate).startOf("week");
    const end = moment(endDate).endOf("week");
    const weeks = [];

    const current = start.clone();
    while (current.isBefore(end)) {
      const weekStart = current.clone();
      const weekEnd = moment.min(current.clone().add(6, "days"), end);
      weeks.push({ weekStart: weekStart.format("D MMMM YYYY"), weekEnd: weekEnd.format("D MMMM YYYY") });
      current.add(7, "days");
    }

    return weeks;
  };

  // TIMETABLE WEEKS
  const weeks = assessmentStructure ? divideDateRangeIntoWeeks(assessmentStructure.startDate, assessmentStructure.endDate) : [];

  const goToNextWeek = () => {
    if (currentWeekIndex < weeks.length - 1) {
      return setCurrentWeekIndex(currentWeekIndex + 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };

  const goToPreviousWeek = () => {
    if (currentWeekIndex > 0) {
      return setCurrentWeekIndex(currentWeekIndex - 1);
    }
    return setCurrentWeekIndex(currentWeekIndex);
  };

  const getDaysInCurrentWeek = (week: (typeof weeks)[0]) => {
    if (week) {
      const { weekStart, weekEnd } = week;
      const start = moment(weekStart, "D MMMM YYYY");
      const end = moment(weekEnd, "D MMMM YYYY");
      const daysInWeek = [];

      while (start.isSameOrBefore(end)) {
        // if (schoolDays.includes(start.format("dddd"))) {
        daysInWeek.push({ date: start.format("D MMMM YYYY"), day: start.format("dddd") });
        // }
        start.add(1, "day");
      }

      return daysInWeek;
    }
    return [];
  };

  const daysInWeek = getDaysInCurrentWeek(weeks[currentWeekIndex]);

  // GENERATE TIME PERIOD
  const time = Array.from(
    new Set(
      timetable?.[0]?.timetable?.subjects.flatMap(
        (period) => `${moment(period.startTime, "HH:mm").format("hh:mma")} - ${moment(period.endTime, "HH:mm").format("hh:mma")}`,
      ),
    ),
  );

  console.log({ result: classAssessmentTimetable?.timetable?.subjects });
  return (
    <div className="space-y-6">
      <div className="flex gap-4">
        <div className="flex bg-white rounded-[100px] gap-2">
          {!isLoading &&
            classes &&
            classes?.map((item, i) => (
              <Button
                key={i}
                onClick={() => setTimetableClassFilter(item.id)}
                className={cn(
                  "block h-auto rounded-[100px] bg-white p-2 font-medium text-xs text-black",
                  timetableClassFilter === item.id && "bg-primary-blue-300 text-white",
                )}
              >
                {item.className}
              </Button>
            ))}
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <p className="font-medium text-black">{`Week ${currentWeekIndex + 1} (${weeks?.[currentWeekIndex]?.weekStart || ""} - ${weeks?.[currentWeekIndex]?.weekEnd || ""})`}</p>
          <div className="flex items-center gap-2">
            <ArrowLeft2 color="#8999A9" size={16} onClick={goToPreviousWeek} />
            <p className="flex gap-2 items-center">
              <Calendar color="#8999A9" size={16} /> Week {currentWeekIndex + 1}
            </p>
            <ArrowRight2 color="#8999A9" size={16} onClick={goToNextWeek} />
          </div>
        </div>
        <div className="rounded-[20px] bg-white pb-6">
          {loading ? (
            <div className="grid-cols-6 gap-4 grid pt-10">
              {[...Array(42)].fill("i").map((_, i) => (
                <Skeleton key={`skeleton-${i}`} className="h-28 bg-white w-full" />
              ))}
            </div>
          ) : (
            <ScrollArea>
              <div className="py-7 px-6 ">
                <div className=" bg-white">
                  <div className="grid rounded-[10px]" style={{ gridTemplateColumns: `repeat(${daysInWeek?.length + 1}, 1fr)` }}>
                    {/* TIME COLUMN HEADER */}
                    <div aria-description="time period" className="w-[166px] p-3"></div>
                    {/* SUBJECT COLUMN HEADER */}
                    {daysInWeek?.map((day, i) => (
                      <div className="p-3 w-[166px] " key={i}>
                        <p className="text-center  font-bold text-sm uppercase text-grey-500 px-4">{day.day}</p>
                        {day && (
                          <div className="text-center text-sm font-bold text-black w-[148px] px-4">
                            {moment(day.date).format("D/M/yyyy")}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className=" grid " style={{ gridTemplateColumns: `repeat(${daysInWeek?.length + 1}, 1fr)` }}>
                    {/* TIME COLUMN */}
                    <div
                      className="grid gap-y-3 w-[166px]"
                      style={{
                        gridTemplateRows: `repeat(${time?.length}, 1fr}`,
                      }}
                    >
                      {time?.map((item) => (
                        <div className=" flex items-center justify-center w-[148px] h-[100px] p-3" key={item}>
                          <p className="text-center font-bold text-sm text-black">{item}</p>
                        </div>
                      ))}
                    </div>
                    {/* SUBJECTS COLUMN */}
                    {daysInWeek?.map((work) => {
                      return (
                        <div className="p-3 bg-white px-4 flex flex-col gap-y-3  w-[166px]" key={work.date}>
                          {classAssessmentTimetable?.timetable?.subjects
                            ?.filter((period) => moment(period.date).isSame(moment(work.date, "D MMMM YYYY"), "day"))
                            .map((per, i) => {
                              return <TeacherSubjectView key={i} {...per} />;
                            })}
                          {classAssessmentTimetable?.timetable?.subjects?.every(
                            (period) => !moment(period.date).isSame(moment(work.date, "D MMMM YYYY"), "day"),
                          ) && <div className="text-center text-grey-500 w-[148px]"></div>}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
              <ScrollBar orientation="horizontal" />
            </ScrollArea>
          )}
        </div>
      </div>
    </div>
  );
};

export default PreviewAssessmentTimetable;

function TeacherSubjectView({ subjectName, invigilators }: ResponseData["timetable"]["subjects"][0]) {
  return (
    <div className="border-[0.5px] border-grey-200 rounded-[20px] bg-white p-3 space-y-2 w-[148px]  h-[100px]">
      <div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <p className="font-bold text-sm text-black border-none line-clamp-1 text-start">{subjectName || ""}</p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-bold text-sm text-black border-none">{subjectName || ""}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <p className="text-xs text-grey-500 line-clamp-1 w-fit border-[#F2F5F899] text-start">
                {invigilators?.[0]?.name || ""}
              </p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs text-grey-500 w-fit border-[#F2F5F899]">{invigilators?.[0]?.name || ""}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
    </div>
  );
}
