"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { REPORT_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/teacher/timetable/mutations";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import useTeacherDailyTimetable, { DailyTimetable } from "@/hooks/graphql/queries/teacher/useTeacherDailyTimetable";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowCircleLeft, ArrowCircleRight, Clock, Video } from "iconsax-react";
import moment from "moment";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const OverviewTimetable = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentClassIndex, setCurrentClassIndex] = useState(0);
  const { academicYear } = useCurrentAcademicSession();

  const { data: dailyTimetable, loading } = useTeacherDailyTimetable({
    academicSessionId: academicYear?.id || "",
    date: moment().format("YYYY-MM-DD"),
  });

  const { classArms, isLoading: isClassLoading } = useTeacherAssignedClass();

  const myClasses = classArms?.flatMap((item) =>
    item.classArms.map((val) => ({
      title: `${item.className} - ${val.classArmName}`,
      value: val.id,
    })),
  );

  const { data, isLoading } = useTeacherTimetable({ classArmIds: [myClasses?.[currentClassIndex]?.value] });

  const maxIndex = Math.max(0, (data?.[0]?.days?.[0]?.periods?.length ?? 0) - 1 || 6); //index of day with most subjects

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

  return (
    <div className="bg-white">
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-black">Today&apos;s Class</span>
        </div>
      </div>
      <Separator />
      <div className="flex p-4">
        <div className="max-w-8 flex justify-center items-center">
          <Button variant="ghost" onClick={handlePrev}>
            <ArrowCircleLeft size="16" color="#8999A9" />
          </Button>
        </div>
        <div className="flex flex-1 gap-4 border-x p-2 border-grey-300 max-w-[774px] [@media(width>=1400px)]:max-w-[884px]">
          {isLoading ? (
            <div className="grid grid-cols-4 gap-4">
              {[...Array(4)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-40" />
              ))}
            </div>
          ) : (
            dailyTimetable?.map((item, index) => (
              <div className="flex gap-4 items-center" key={item.day + index}>
                <div className="flex flex-1 gap-4 overflow-x-hidden max-w-[604px] xl:max-w-[664px] [@media(width>=1400px)]:max-w-full">
                  <ClassInfo key={index} {...item} />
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

function ClassInfo({ className, subjectName, startTime, endTime, classId, periodId }: DailyTimetable) {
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

  // if (isFreePeriod) {
  //   return (
  //     <div className="min-w-[220px] justify-center flex flex-col p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px] min-h-[163px]">
  //       <p className="font-medium text-sm text-black line-clamp-1 text-start">FREE PERIOD</p>
  //       <Badge
  //         className={cn(
  //           "h-auto mt-auto bg-grey-100 text-xs tracking-[0%] rounded-lg font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px]",
  //           {
  //             "bg-accent-yellow-100": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
  //             "text-warning-yellow": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
  //             "bg-accent-orange-100": moment().isBefore(moment(startTime, "HH:mm")),
  //             "text-error-red": moment().isBetween(moment(startTime, "HH:mm"), moment(endTime, "HH:mm")),
  //             "bg-[#CFE5FC]": moment(startTime, "HH:mm").isAfter(moment()),
  //             "text-primary-blue-200": moment(startTime, "HH:mm").isAfter(moment()),
  //           },
  //         )}
  //       >
  //         <Clock size={16} color="#302F37" />
  //         <span>{`${moment(startTime, "HH:mm").format("hh:mma")}-${moment(endTime, "HH:mm").format("hh:mma")}`}</span>
  //       </Badge>
  //     </div>
  //   );
  // }
  return (
    <div className="min-w-[220px] flex flex-col justify-between p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px] min-h-[163px]">
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger>
            <p className="font-medium text-sm text-black line-clamp-1 text-start">{subjectName || ""}</p>
          </TooltipTrigger>
          <TooltipContent>
            <p className="font-medium text-sm text-black">{subjectName || ""}</p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
      <div className="flex">
        <p>{className}</p>
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger>
              <Badge
                className={cn(
                  "h-auto mt-auto bg-grey-100 text-xs tracking-[0%] font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px] line-clamp-1",
                )}
              >
                <span>{subjectName || ""}</span>
              </Badge>
            </TooltipTrigger>
            <TooltipContent>
              <p className="font-medium text-sm text-primary-blue-300">{subjectName}</p>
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
