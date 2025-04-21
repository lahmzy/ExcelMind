"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Skeleton } from "@/components/ui/skeleton";
import { useStudentTimetable } from "@/hooks/graphql/queries/student/useStudentTimetable";
import { cn } from "@/lib/utils";
import { ITimetableDay } from "@/store/admin-tempTimetable-store";
import { ArrowLeft2, ArrowRight2, Clock } from "iconsax-react";
import moment, { Moment } from "moment";
import React, { useState } from "react";

function ClassCard({ subject, startTime, endTime }: ITimetableDay["periods"][0]) {
  function generateClockColor(status: string) {
    switch (status) {
      case "ended":
        return "#DB4A35";
      case "ongoing":
        return "#4BB543";
      default:
        return "#107FEF";
    }
  }
  function generateBadgeColor(status: string) {
    switch (status) {
      case "ended":
        return "text-error-red bg-accent-orange-100";
      case "ongoing":
        return "text-success-green bg-[#4BB54326]";
      case "not-started":
        return "text-primary-blue-200 bg-primary-blue-100";
      default:
        return "text-primary-blue-200 bg-primary-blue-100";
    }
  }

  return (
    <div className="space-y-4 bg-white border-[0.5px] border-grey-300 shadow-sm shadow-[#77777712] py-4 px-2 rounded-[8px] h-full">
      <div className="space-y-[10px]">
        {/* <p className="font-medium text-sm tracking-[0%] text-black">{title}</p> */}
        <Badge className="p-1 bg-grey-100 hover:bg-grey-100 text-xs font-medium tracking-[0%] text-success-green rounded-[8px]">
          {subject?.subjectName || "Free Period"}
        </Badge>
        {/* <p className="text-xs tracking-[0%] text-black">{classItem}</p> */}
        <div className={cn("flex gap-[10px] items-center rounded-[8px] py-1 px-2", generateBadgeColor(status))}>
          <Clock size={16} color={generateClockColor(status)} />
          <p className="text-xs tracking-[0%]">{`${moment(startTime, "HH:mm").format("hh:mmA")}-${moment(endTime, "HH:mm").format("hh:mmA")}`}</p>
        </div>
      </div>
      {status !== "ended" && (
        <div className="">
          <Button className="h-auto font-medium text-xs text-white tracking-[0%] bg-primary-blue-200 rounded-[5px] py-[6px] px-[8.5px]">
            Join Class
          </Button>
        </div>
      )}
    </div>
  );
}

function Header({
  currentDate,
  setCurrentDate,
}: {
  currentDate: Moment;
  setCurrentDate: React.Dispatch<React.SetStateAction<Moment>>;
}) {
  const handlePreviousDay = () => {
    setCurrentDate((prevDate) => moment(prevDate).subtract(1, "days"));
  };

  const handleNextDay = () => {
    setCurrentDate((prevDate) => moment(prevDate).add(1, "days"));
  };
  return (
    <div className="flex justify-between items-center gap-4">
      <h2 className="text-lg tracking-[-2%] text-[#111A24] ">Today’s Class</h2>
      <div className="flex items-center gap-2">
        <Button onClick={handlePreviousDay} className="h-auto bg-transparent rounded-none shadow-none hover:bg-white w-fit">
          <ArrowLeft2 size={24} color="#8999A9" />
        </Button>
        <p className="font-medium text-xs tracking-[0%] text-black">{currentDate.format("D MMM YYYY")}</p>
        <Button onClick={handleNextDay} className="h-auto bg-transparent rounded-none shadow-none hover:bg-white w-fit">
          <ArrowRight2 size={24} color="#8999A9" />
        </Button>
      </div>
    </div>
  );
}
const TodaysClass = () => {
  const { data: response, isLoading } = useStudentTimetable();
  const [currentDate, setCurrentDate] = useState(moment());

  const currentDayClasses = response?.[0].days.find((day) => day.day.toLowerCase() === currentDate.format("dddd").toLowerCase());

  if (isLoading) {
    return (
      <div className="w-full  bg-transparent">
        <div className="flex justify-between mb-6">
          <Skeleton className="w-[200px]  h-4 bg-slate-300" />
          <Skeleton className="w-[100px] h-4 bg-slate-300" />
        </div>
        <div className="flex gap-4">
          <div className="sm:basis-1/3">
            <Skeleton className="w-full h-32 bg-slate-300" />
          </div>
          <div className="sm:basis-1/3">
            <Skeleton className="w-full h-32 bg-slate-300" />
          </div>
          <div className="sm:basis-1/3">
            <Skeleton className="w-full h-32 bg-slate-300" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-[25px] w-full">
      <Carousel
        className="w-full max-w-full"
        opts={{
          align: "start",
        }}
      >
        <Header currentDate={currentDate} setCurrentDate={setCurrentDate} />

        {!currentDayClasses ? (
          <p className="text-center mt-10 text-black">No Class Today</p>
        ) : (
          <>
            <CarouselContent className="mt-[25px]">
              {currentDayClasses?.periods?.map((item, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4 ">
                  <div className=" h-full">
                    <ClassCard {...item} />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-0 bg-[#CFE5FC80] z-50 cursor-pointer size-[46.18px] rounded-full" />
            <CarouselNext className="right-0 bg-[#CFE5FC80] size-[46.18px] rounded-full" />
          </>
        )}
      </Carousel>
    </div>
  );
};

export default TodaysClass;
