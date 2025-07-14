"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Skeleton } from "@/components/ui/skeleton";
import useStudentGetSubjects from "@/hooks/graphql/queries/student/e-library/useStudentGetSubjects";
import { useStudentTimetable } from "@/hooks/graphql/queries/student/useStudentTimetable";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { cn } from "@/lib/utils";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { ArrowLeft2, ArrowRight2, Clock } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import React, { useState } from "react";
import JoinClass from "./JoinClass";

const Classes = () => {
  const [value, setValue] = useState("all");
  const [currentDate, setCurrentDate] = useState(moment());
  const { data: response, isLoading } = useStudentTimetable();
  const { user } = useCurrentUser();
  const classLevelId = user?.classLevelId || "";

  const { data, loading } = useStudentGetSubjects(classLevelId);

  const allSubjects = data?.map((item) => ({
    label: item.subjectName,
    value: item.id,
  }));

  const currentDayClasses = response?.[0].days.find((day) => day.day.toLowerCase() === currentDate.format("dddd").toLowerCase());

  function handlePreviousDay() {
    setCurrentDate((prevDate) => moment(prevDate).subtract(1, "days"));
  }
  function handleNextDay() {
    setCurrentDate((prevDate) => moment(prevDate).add(1, "days"));
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between gap-6">
        <div className="space-y-2">
          <h1 className="font-bold text-2xl text-black tracking-[0%]">Classes</h1>
          <p className="text-base text-grey-500 tracking-grey-500">
            Here are your classes in an array which serves as your timetables
          </p>
        </div>
        <div className="">
          <div className="flex items-center gap-5">
            <Button
              onClick={handlePreviousDay}
              className="size-9 flex justify-center items-center rounded-full bg-primary-teal-100 shadow-none hover:bg-white"
            >
              <ArrowLeft2 size={24} color="#302F37" />
            </Button>
            <p className="font-medium text-base text-[#888888] tracking-[1.5%]">{`${currentDate.isSame(moment(), "day") ? "Today" : currentDate.format("dddd")} • ${currentDate.format("D MMM YYYY")}`}</p>
            <Button
              onClick={handleNextDay}
              className="size-9 flex justify-center items-center rounded-full bg-primary-teal-100 shadow-none hover:bg-white "
            >
              <ArrowRight2 size={24} color="#302F37" />
            </Button>
          </div>
        </div>
      </div>
      <section className="space-y-8">
        <CustomRadio
          data={[
            {
              label: "All",
              value: "all",
            },
            ...allSubjects,
          ]}
          setValue={setValue}
          value={value}
        />
        {isLoading || loading ? (
          <div className="grid justify-center md:justify-start grid-cols-[repeat(auto-fit,minmax(min(100%,260px),260px))] gap-5">
            {[...Array(8)].fill("i").map((_, i) => (
              <Skeleton key={i} className="w-full bg-white h-72 rounded-[25px]" />
            ))}
          </div>
        ) : !currentDayClasses ? (
          <p className="text-center mt-10 text-black">No Class Today</p>
        ) : (
          <div className="grid justify-center md:justify-start grid-cols-[repeat(auto-fit,minmax(min(100%,260px),260px))] gap-5">
            {currentDayClasses?.periods
              ?.filter((period) => value === "all" || period?.subject?.id === value)
              ?.map((item, index) => <ClassCard {...item} key={index} />)}
          </div>
        )}
      </section>
    </div>
  );
};

function ClassCard({ subject, startTime, endTime, ...rest }: ITimetableDay["periods"][0]) {
  function generateColor(status: string) {
    switch (status) {
      case "active":
        return { iconColor: "#4BB543", bgClr: "bg-[#4BB54326]", textClr: "text-success-green" };
      case "inactive":
        return { iconColor: "#107FEF", bgClr: "bg-primary-blue-100", textClr: "text-primary-blue-200 " };
      case "completed":
        return { iconColor: "#DB4A35", bgClr: "bg-accent-orange-100", textClr: "text-error-red" };
      default:
        return { iconColor: "#302F37", bgClr: "", textClr: "text-[#302F37]" };
    }
  }
  const windowStart = moment(startTime, "HH:mm").subtract(15, "minutes");
  const classEnd = moment(endTime, "HH:mm");
  const now = moment();
  const status = now.isBetween(windowStart, classEnd, undefined, "[]")
    ? "active"
    : now.isAfter(classEnd)
      ? "completed"
      : "inactive";

  return (
    <Card className="rounded-[25px] shadow-sm shadow-[#4545451F]">
      <CardHeader className="rounded-[25px] p-[6px]">
        <Image
          src="/images/classPlaceholder.png"
          width={248}
          height={154}
          alt="placeholder classroom"
          className="w-[249px] h-[154px]"
        />
      </CardHeader>
      <CardContent className="p-4 pb-[54px] flex flex-col">
        <div className="p-2 text-center flex flex-col items-center justify-center bg-grey-100 rounded-[10.4px] space-y-[6.5px]">
          <p className="text-xs font-light text-black">{subject?.subjectName || "FREE PERIOD"}</p>
          {/* <h2 className="font-bold text-base text-black">{title}</h2> */}
          {/* <p className="font-medium text-xs text-black">{studentClass}</p> */}
          <Badge
            className={cn(
              "font-normal space-x-[6.5px] rounded-[5.2px] py-[2.6px] px-[5.2px] hover:bg-inherit ",
              generateColor(status).bgClr,
              generateColor(status).textClr,
            )}
          >
            <Clock size={20} color={generateColor(status).iconColor} />
            <span className="text-xs">
              {status === "completed"
                ? "Class Ended"
                : `${moment(startTime, "HH:mm").format("hh:mmA")}- ${moment(endTime, "HH:mm").format("hh:mmA")}`}
            </span>
          </Badge>
        </div>
        {/* {subject?.subjectName && ( */}
        {subject?.subjectName && status === "active" && (
          <JoinClass subject={subject} startTime={startTime} endTime={endTime} {...rest} />
        )}
      </CardContent>
    </Card>
  );
}

interface RadioProps {
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  data: { label: string; value: string }[];
}
function CustomRadio({ value, setValue, data }: RadioProps) {
  return (
    <RadioGroup
      defaultValue={data?.[0]?.value || ""}
      onValueChange={(e) => setValue(e)}
      className="flex flex-wrap w-fit rounded-[100px] px-4 py-[2px] border border-grey-200 bg-transparent"
    >
      {data?.map((item) => (
        <div className="flex items-center relative" key={item?.value}>
          <RadioGroupItem value={item?.value} id={item?.value} className="absolute opacity-0 inset-0" />
          <Label
            htmlFor={item?.value}
            className={cn(
              "py-[6px] h-full px-3 text-xs font-medium cursor-pointer",
              value === item?.value && "bg-activeClass text-white rounded-[100px]",
              // selectedClassName,
            )}
          >
            {item?.label || ""}
          </Label>
        </div>
      ))}
    </RadioGroup>
  );
}

export default Classes;
