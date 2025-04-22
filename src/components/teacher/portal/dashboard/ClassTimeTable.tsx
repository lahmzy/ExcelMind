"use client";

import FormButton from "@/components/form/FormButton";
import InputField from "@/components/form/InputField";
import SelectField from "@/components/form/SelectField";
import Modal from "@/components/modal/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Form, FormField, FormItem, FormLabel } from "@/components/ui/form";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { REPORT_TIMETABLE_CONFLICT } from "@/hooks/graphql/mutations/teacher/timetable/mutations";
import {
  GetTeacherAssignedClassResponse,
  useTeacherAssignedClass,
} from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useTeacherSubjectTimetable } from "@/hooks/graphql/queries/teacher/useTeacherSubjectTimetable";
import { useTeacherTimetable } from "@/hooks/graphql/queries/teacher/useTeacherTimetable";
import { IPeriod, ITimetableDay } from "@/store/admin-tempTimetable-store";
import { gql, useMutation, useQuery } from "@apollo/client";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowCircleLeft,
  ArrowCircleRight,
  ArrowLeft2,
  ArrowRight2,
  Clock,
  DocumentDownload,
  Edit2,
  Information,
} from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FormType } from "../teachings/SendReminder";

const items = [
  {
    day: "Mon",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Tues",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Wed",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Thurs",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
  {
    day: "Fri",
    subjects: [
      {
        name: "Basic Science",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Mathematics",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "English",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "History",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Geography",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Physical Education",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
      {
        name: "Art",
        time: `${moment().format("hh:mma")}-${moment().format("hh:mma")}`,
      },
    ],
  },
];

const ClassTimeTable = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentClassIndex, setCurrentClassIndex] = useState(0);

  const [showMore, setShowMore] = useState(false);

  const { classTeacherFor } = useTeacherAssignedClass();

  const myClasses = classTeacherFor?.flatMap((item) =>
    item.classArms.map((val) => ({
      title: `${item.className} - ${val.classArmName}`,
      value: val.id,
    })),
  );

  const { data, isLoading } = useTeacherTimetable({ classArmId: myClasses?.[currentClassIndex]?.value || "" });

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
    if (currentIndex < maxClassIndex) {
      setCurrentClassIndex(currentClassIndex + 1);
    }
  }
  function handlePrevClass() {
    if (currentIndex > 0) {
      setCurrentClassIndex(currentClassIndex - 1);
    }
  }

  const currentDay = showMore
    ? data?.filter((item) => item.classLevelId === myClasses[currentClassIndex].value)?.[0].days
    : data
        ?.filter((item) => item.classLevelId === myClasses[currentClassIndex].value)?.[0]
        .days.filter((item) => item.day.toLowerCase() === moment().format("dddd").toLowerCase());

  const timePeriods = currentDay?.[0]?.periods.map((item) => ({ title: item.startTime, value: item.id }));

  const startAndEndTime = currentDay?.[0]?.periods.flatMap(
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
    <div>
      <div className="flex justify-between items-center p-4">
        <div className="flex items-center gap-2">
          <Button className="p-0" variant="ghost" onClick={handlePrevClass}>
            <ArrowLeft2 size={24} color="#8999A9" />
          </Button>
          <span className="font-bold text-black">{myClasses[currentClassIndex]?.title || "Class"} Timetable</span>
          <Button variant="ghost" className="p-0" onClick={handleNextClass}>
            <ArrowRight2 size={24} color="#8999A9" />
          </Button>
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
            <div className="grid grid-cols-7 gap-4">
              {[...Array(35)].fill(1).map((_, index) => (
                <Skeleton key={index} className="w-full h-20" />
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
                  <div className="w-9 font-medium text-sm text-grey-400 min-w-[80px] capitalize">{item.day}</div>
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
      <Separator />
      <div className="flex justify-end py-2 px-4">
        <Button variant="link" className="font-medium text-xs text-primary-blue-300" onClick={() => setShowMore(!showMore)}>
          {showMore ? "View less" : "View more"}
        </Button>
      </div>
    </div>
  );
};

export default ClassTimeTable;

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

function ClassInfo({ subject, startTime, endTime, id, timePeriods }: ClassInfoProps) {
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

  return (
    <div className="min-w-[174px] flex flex-col justify-between p-2 space-y-3 border-[0.5px] border-grey-300 rounded-[8px] h-24">
      <div className="flex gap-2.5 items-center">
        <div className="size-[26px] flex items-center justify-center rounded-full text-[8px] text-white bg-primary-blue-200">
          {subject?.subjectName?.slice(0, 3).toUpperCase() || "N/A"}
        </div>
        {subject?.subjectName ? (
          <Dialog>
            <DialogTrigger className="font-medium text-sm text-black">{subject?.subjectName}</DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <div className="flex gap-3 bg-[#E1F8F9] rounded-[5px] p-3">
                  <Information color="#08CCD5" size={16} />
                  <DialogTitle className="text-black font-normal text-sm">
                    Approve if the schedule works for you, flag a conflict if you’re unavailable, or suggest an alternative time.
                  </DialogTitle>
                </div>
              </DialogHeader>
              <div className="space-y-2">
                <Button className="flex h-auto bg-white gap-2 items-center font-semibold text-black text-sm p-3 rounded-[5px] border border-grey-100 w-full justify-start">
                  <Image src="/icons/checkbox.svg" alt="checkbox icon" width={16} height={16} />
                  Approve Schedule
                </Button>
                <Dialog>
                  <DialogTrigger className="flex gap-2 items-center font-semibold text-black text-sm p-3 rounded-[5px] border border-grey-100 w-full">
                    <Information color="#DB4A35" size={16} />
                    Flag Conflict
                  </DialogTrigger>
                  <Modal>
                    <DialogHeader>
                      <div className="flex gap-3 bg-[#DB4A3533] items-center rounded-[5px] p-3">
                        <Information color="#DB4A35" size={16} />
                        <DialogTitle className="text-black font-bold text-lg">Flag a Conflict</DialogTitle>
                      </div>
                    </DialogHeader>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(submit)}>
                        <div className="space-y-8 pt-8">
                          <FormField
                            control={form.control}
                            name="reasonForUnavailability"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="font-medium text-base text-grey-500">Reason for unavailability</FormLabel>
                                <Textarea
                                  disabled={loading}
                                  placeholder="Give reason for raising a conflict"
                                  {...field}
                                ></Textarea>
                              </FormItem>
                            )}
                          />
                          <div className="space-y-2">
                            <p className="font-medium text-base text-grey-500">Suggest alternative period</p>
                            <div className="grid grid-cols-2 gap-x-8">
                              <SelectField
                                control={form.control}
                                name="alternativeDay"
                                disabled={loading}
                                options={[
                                  {
                                    label: "Monday",
                                    value: "MONDAY",
                                  },
                                  {
                                    label: "Tuesday",
                                    value: "TUESDAY",
                                  },
                                  {
                                    label: "Wednesday",
                                    value: "WEDNESDAY",
                                  },
                                  {
                                    label: "Thursday",
                                    value: "THURSDAY",
                                  },
                                  {
                                    label: "Friday",
                                    value: "FRIDAY",
                                  },
                                ]}
                              />
                              <SelectField
                                control={form.control}
                                name="alternativeTime"
                                disabled={loading}
                                options={
                                  timePeriods?.map((item) => ({
                                    label: moment(item.title, "HH:mm").format("hh:mmA"),
                                    value: item.title,
                                  })) || []
                                }
                              />
                            </div>
                          </div>
                          <DialogFooter>
                            <DialogClose className="border border-grey-200 p-4 rounded-[5px]">Cancel</DialogClose>
                            <FormButton isLoading={loading} className="w-fit">
                              Send Feedback
                            </FormButton>
                          </DialogFooter>
                        </div>
                      </form>
                    </Form>
                  </Modal>
                </Dialog>
              </div>
            </DialogContent>
          </Dialog>
        ) : (
          <span className="font-medium text-sm text-black"> FREE PERIOD</span>
        )}
      </div>
      <Badge className="h-auto mt-auto bg-grey-100 text-xs tracking-[0%] font-medium text-black hover:bg-grey-100 py-1 px-2 space-x-[6px]">
        <Clock size={16} color="#302F37" />
        <span>{`${moment(startTime, "HH:mm").format("hh:mma")}-${moment(endTime, "HH:mm").format("hh:mma")}`}</span>
      </Badge>
    </div>
  );
}
