"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { REPORT_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/teacher/timetable/mutations";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { cn } from "@/lib/utils";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowCircleLeft, ArrowCircleRight, Clock, DocumentDownload, Video } from "iconsax-react";
import moment from "moment";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const OverviewTimetable = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentClassIndex, setCurrentClassIndex] = useState(0);

  const [showMore, setShowMore] = useState(false);

  const { classTeacherFor, isLoading: isClassLoading } = useTeacherAssignedClass();
  console.log({ classTeacherFor });

  const myClasses = classTeacherFor?.flatMap((item) =>
    item.classArms.map((val) => ({
      title: `${item.className} - ${val.classArmName}`,
      value: val.id,
    })),
  );

  const { data, isLoading } = useTeacherTimetable({ classArmIds: [myClasses?.[currentClassIndex]?.value] });

  const maxIndex = Math.max(0, (data?.[0]?.days?.[0]?.periods?.length ?? 0) - 1 || 6); //index of day with most subjects

  const maxClassIndex = myClasses?.length - 1 || 0;

  function handleNext() {
    if (currentIndex < maxIndex) {
      setCurrentIndex(currentIndex + 1);
    }
  }
  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }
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

  const currentDay = showMore
    ? data?.filter((item) => item.classLevelId === myClasses[currentClassIndex].value)?.[0]?.days
    : data
        ?.filter((item) => item.classLevelId === myClasses[currentClassIndex].value)?.[0]
        ?.days.filter((item) => item.day.toLowerCase() === moment().format("dddd").toLowerCase());

  const timePeriods = currentDay?.[0]?.periods?.map((item) => ({ title: item.startTime, value: item.id }));

  const startAndEndTime = currentDay?.[0]?.periods?.flatMap(
    (item) => `${moment(item.startTime, "HH:mm").format("hh:mma")} -  ${moment(item.endTime, "HH:mm").format("hh:mma")}`,
  );

  function handleDownload() {
    const sortedDays = [...(currentDay || [])].sort((a, b) => {
      const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
      return daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase());
    });
    const csvContent = [
      ["Time", ...(sortedDays?.map((item) => item.day) || [])],
      ...(startAndEndTime?.map((time, index) => [
        time,
        ...(sortedDays?.map((item) => {
          const period = item.periods[index];
          return period ? `${period.subject?.subjectName || "FREE PERIOD"}` : "";
        }) || []),
      ]) || []),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "timetable.csv";
    link.click();
  }

  return (
    <div className="bg-white">
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-black">Today&apos;s Class</span>
        </div>
        <div className="flex items-center gap-4">
          <Button className="font-medium text-xs text-grey-400" variant="ghost" onClick={handleDownload}>
            <DocumentDownload size={14} color="#8999A9" /> Download
          </Button>
          {/* <Button variant="ghost" className="font-medium text-xs text-grey-400">
            <Edit2 size={14} color="#8999A9" /> Edit
          </Button> */}
        </div>
      </div>
      <Separator />
      <div className="flex p-4">
        <div className="max-w-8 flex justify-center items-center">
          <Button variant="ghost" onClick={handlePrev}>
            <ArrowCircleLeft size="16" color="#8999A9" />
          </Button>
        </div>
        <div className="flex-1 space-y-4 border-x p-2 border-grey-300 max-w-[774px] [@media(width>=1400px)]:max-w-[884px]">
          {isLoading ? (
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-40" />
              ))}
            </div>
          ) : (
            [...(currentDay || [])]
              ?.sort((a, b) => {
                const daysOfWeek = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
                return daysOfWeek.indexOf(a.day.toLowerCase()) - daysOfWeek.indexOf(b.day.toLowerCase());
              })
              .map((item) => (
                <div className="flex gap-4 items-center" key={item.day}>
                  <div className="flex flex-1 gap-4 overflow-x-hidden max-w-[604px] xl:max-w-[664px] [@media(width>=1400px)]:max-w-full">
                    {item.periods
                      ?.slice(currentIndex, currentIndex + 5)
                      .map((subject, index) => <ClassInfo key={index} {...subject} timePeriods={timePeriods} />)}
                  </div>
                </div>
              ))
          )}
        </div>
        <div className="max-w-8 flex justify-center items-center">
          <Button variant="ghost" onClick={handleNext}>
            <ArrowCircleRight size="16" color="#8999A9" />
          </Button>
        </div>
      </div>
      {/* <Separator />
      <div className="flex justify-end py-2 px-4">
        <Button variant="link" className="font-medium text-xs text-primary-blue-300" onClick={() => setShowMore(!showMore)}>
          {showMore ? "View less" : "View more"}
        </Button>
      </div> */}
    </div>
  );
};

export default OverviewTimetable;

const ConflictFormSchema = z.object({
  alternativeDay: z.string(),
  alternativeTime: z.string(),
  reasonForUnavailability: z.string(),
});

type ConflictFormType = z.infer<typeof ConflictFormSchema>;

type TimetableProps = ITimetableDay["periods"][0];
interface ClassInfoProps extends TimetableProps {
  timePeriods?: { title: string; value: string }[];
}

function ClassInfo({ subject, startTime, endTime, id, isFreePeriod, timePeriods }: ClassInfoProps) {
  const form = useForm<ConflictFormType>({
    defaultValues: {
      alternativeDay: "",
      alternativeTime: "",
      reasonForUnavailability: "",
    },
    resolver: zodResolver(ConflictFormSchema),
  });

  const [reportConflict, { loading }] = useMutation(REPORT_TIMETABLE_CONFLICT, {
    onCompleted: (data) => {
      if (data?.teacher_flagTimetablePeriodAsConflict?.status === "success") {
        toast.success(data.teacher_flagTimetablePeriodAsConflict.message);
      } else {
        toast.error(data.teacher_flagTimetablePeriodAsConflict.message);
      }
    },
    onError: (error) => {
      toast.error(error.message);
    },
  });

  function submit(val: ConflictFormType) {
    reportConflict({
      variables: {
        flagTimetablePeriodAsConflict: {
          conflictMeta: {
            alternativeDay: val.alternativeDay,
            alternativeTime: val.alternativeTime,
            alternativePeriodId: timePeriods?.find((item) => item.title === val.alternativeTime)?.value,
            reasonForUnavailability: val.reasonForUnavailability,
          },
          periodId: id,
        },
      },
    });
  }

  if (isFreePeriod) {
    return (
      <div className="min-w-[220px] justify-center flex flex-col p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px] min-h-[163px]">
        <p className="font-medium text-sm text-black line-clamp-1 text-start">FREE PERIOD</p>
        <Badge
          className={cn(
            "h-auto mt-auto bg-grey-100 text-xs tracking-[0%] rounded-lg font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px]",
            {
              "bg-accent-yellow-100": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
              "text-warning-yellow": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
              "bg-accent-orange-100": moment().isBefore(moment(startTime, "HH:mm")),
              "text-error-red": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
              "bg-[#CFE5FC]": moment(startTime, "HH:mm").isAfter(moment()),
              "text-primary-blue-200": moment(startTime, "HH:mm").isAfter(moment()),
            },
          )}
        >
          <Clock size={16} color="#302F37" />
          <span>{`${moment(startTime, "HH:mm").format("hh:mma")}-${moment(endTime, "HH:mm").format("hh:mma")}`}</span>
        </Badge>
      </div>
    );
  }
  return (
    <div className="min-w-[220px] flex flex-col justify-between p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px] min-h-[163px]">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <p className="font-medium text-sm text-black line-clamp-1 text-start">{subject?.subjectName}</p>
          </TooltipTrigger>
          <TooltipContent>
            <p className="font-medium text-sm text-black">{subject?.subjectName}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <div className="flex">
        {/* <p>Grade 2B</p> */}
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Badge
                className={cn(
                  "h-auto mt-auto bg-grey-100 text-xs tracking-[0%] font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px] line-clamp-1",
                )}
              >
                <span>{subject?.subjectName || ""}</span>
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-medium text-sm text-primary-blue-300">{subject?.subjectName}</p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <Badge
        className={cn(
          "h-auto mt-auto bg-grey-100 text-xs tracking-[0%] rounded-lg font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px]",
          {
            "bg-accent-yellow-100": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
            "text-warning-yellow": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
            "bg-accent-orange-100": moment().isBefore(moment(startTime, "HH:mm")),
            "text-error-red": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
            "bg-[#CFE5FC]": moment(startTime, "HH:mm").isAfter(moment()),
            "text-primary-blue-200": moment(startTime, "HH:mm").isAfter(moment()),
          },
        )}
      >
        <Clock size={16} color="#302F37" />
        <span>{`${moment(startTime, "HH:mm").format("hh:mma")}-${moment(endTime, "HH:mm").format("hh:mma")}`}</span>
      </Badge>

      <Button
        className={cn(
          "text-white py-2 bg-primary-blue-300 w-fit h-auto border",
          moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm"))
            ? "bg-primary-blue-300 text-white"
            : moment().isAfter(moment(endTime, "HH:mm"))
              ? "bg-transparent border border-grey-400 text-grey-400"
              : moment().isBefore(moment(startTime, "HH:mm"))
                ? "bg-transparent border border-primary-blue-300 text-primary-blue-300"
                : "",
        )}
        disabled={moment().isAfter(moment(endTime, "HH:mm"))}
      >
        <Video
          size={16}
          className=""
          color={moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")) ? "white" : "#094989"}
        />
        Start Class
      </Button>
    </div>
  );
}
