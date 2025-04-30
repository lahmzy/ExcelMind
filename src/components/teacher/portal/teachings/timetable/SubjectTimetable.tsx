import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useTeacherCurrentAcademicSession } from "@/hooks/graphql/queries/teacher/useAcademicSession";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherSubjectTimetable } from "@/hooks/graphql/queries/teacher/useTeacherSubjectTimetable";
import { convertTo12HourFormat } from "@/lib/utils";
import { IPeriod } from "@/store/admin-tempTimetable-store";
import { compareAsc, parse } from "date-fns";
import { ArrowLeft2, ArrowRight2 } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import { useState } from "react";
import TimeTableCard from "../../class/timetable/TimeTableCard";

const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

const SubjectTimetable = () => {
  const { classArms } = useTeacherAssignedClass();
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const { academicYear, isLoading: isAcademicSessionLoading } = useTeacherCurrentAcademicSession();

  const myClasses = classArms?.flatMap((item) =>
    item.classArms.map((val) => ({
      title: `${item.className} - ${val.classArmName}`,
      value: val.id,
    })),
  );

  const maxClassIndex = myClasses?.length - 1 || 0;

  const { data, isLoading } = useTeacherSubjectTimetable({ academicSessionId: academicYear?.id });

  const timetable = [...(data?.filter((item) => item.classLevelId === myClasses[currentClassIndex].value)?.[0]?.days || [])];

  function handleNextClass() {
    if (currentClassIndex < maxClassIndex) {
      setCurrentClassIndex(currentClassIndex + 1);
    }
  }
  function handlePrevClass() {
    if (currentClassIndex > 0) {
      setCurrentClassIndex(currentClassIndex - 1);
    }
  }

  const timetableCopy = [...timetable];

  const compareTimes = (timeA: string, timeB: string) => {
    // Parse needs a format string and a reference date
    const dateA = parse(timeA, "HH:mm", new Date());
    const dateB = parse(timeB, "HH:mm", new Date());
    return compareAsc(dateA, dateB); // Compares two dates
  };
  console.log(
    "sorted parsed",
    ["08:00", "09:56", "11:30", "12:28", "14:24", "08:58", "12:28", "13:26", "13:26"].sort(compareTimes),
  );

  const timePeriods = Array.from(
    new Set(
      timetableCopy
        .flatMap((item) => item.periods.flatMap((per) => ({ start: per.startTime, end: per.endTime })))
        .sort((a, b) => compareTimes(a.start, b.start))
        .map((time) => JSON.stringify(time)),
    ),
  ).map((time) => JSON.parse(time));

  return (
    <div className="w-full">
      <div className="">
        {/* <header className="flex justify-between items-center pt-2">
          <h2 className="text-base font-bold text-em-black">Week 1 (7 Jan 2025 - 14 Jan 2025)</h2>
          <div className="flex items-center gap-2">
            <ArrowLeft2 size={16} color="#8999A9" />
            <div className="flex items-center gap-1">
              <Calendar size={16} color="#8999A9" />
              <span>Week 1</span>
            </div>
            <ArrowRight2 size={16} color="#8999A9" />
          </div>
        </header> */}
        <div className="flex items-center gap-2">
          <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
            <ArrowLeft2 size={24} color="#8999A9" />
          </Button>
          <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
          <Button variant="ghost" className="p-0" onClick={handleNextClass}>
            <ArrowRight2 size={24} color="#8999A9" />
          </Button>
        </div>
      </div>
      <main className=" mt-4 rounded-[8px] bg-white p-4">
        <ScrollArea>
          {isLoading || isAcademicSessionLoading ? (
            <div className="grid grid-cols-7 gap-4">
              {[...Array(35)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
              ))}
            </div>
          ) : timetable && timetable.length > 0 ? (
            <div
              className="grid gap-y-4"
              style={{
                gridTemplateColumns: `repeat(${timetable.length ? timetable.length + 1 : 6}, minmax(156px, 1fr))`,
              }}
            >
              <div className="">
                <p className="min-h-[19px] pt-3 bg-[#F8F8FB] font-bold text-sm text-grey-500">Time</p>
                {timePeriods.map((time, i) => (
                  <div key={i} className=" py-2 border-b h-[180px] font-bold text-sm text-black">
                    {`${moment(time.start, "HH:mm").format("hh:mm A")} - ${moment(time.end, "HH:mm").format("hh:mm A")}`}
                  </div>
                ))}
              </div>
              {timetable
                .sort((a, b) => daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase()))
                .map((day) => (
                  <div key={day.day} className="">
                    <p className="bg-[#F8F8FB] min-w-[156px] pt-3 min-h-[19px] font-bold text-sm uppercase text-grey-500">
                      {day.day}
                    </p>
                    {timePeriods?.map((time) => {
                      const periodExist = day.periods.find((period) => period.startTime === time.start) || null;
                      return (
                        <div key={time.start} className="py-2 min-w-[156px] border-b pr-4 h-[180px]">
                          {periodExist ? <SubjectCards {...periodExist} /> : ""}
                        </div>
                      );
                    })}
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-center">No timetable available for this class</p>
          )}
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </main>
    </div>
  );
};

function SubjectCards({ startTime, endTime, subjectId, subject }: IPeriod) {
  return (
    <div className="rounded-lg min-w-[156px] px-2 pt-4 border border-error-red bg-[#FCE8E380]">
      <Badge className="h-auto bg-[#CFE5FC80] px-2 py-1 rounded text-[10px] text-primary-blue-300 mb-1">Live Class</Badge>
      <div>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <p className="font-bold text-start text-sm mb-[6px] text-black line-clamp-1">{subject?.subjectName || ""}</p>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-bold text-sm mb-[6px] text-black line-clamp-1">{subject?.subjectName || ""}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <p className="text-xs text-grey-500 mb-[6px]">Grade 2B</p>
      <p className="text-xs font-bold text-[#000] mb-2">{`${convertTo12HourFormat(startTime)} - ${convertTo12HourFormat(endTime)}`}</p>
      <hr />
      <div className="px-[6px] py-2 flex justify-between items-center">
        <span className="text-[10px] font-medium text-black">Lesson note</span>
        <Link href="/" inert className="text-primary-blue-300 text-[10px] font-medium">
          View
        </Link>
      </div>
    </div>
  );
}
export default SubjectTimetable;
