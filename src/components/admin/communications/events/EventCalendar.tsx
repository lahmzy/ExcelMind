"use client";

import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import React from "react";
import { DayContentProps } from "react-day-picker";

const eventDays = [new Date("2/12/2025").toISOString(), new Date("2/22/2025").toISOString()];

function DayContent({ date, ...props }: DayContentProps) {
  console.log(date.toISOString());
  return (
    <div
      className={cn(
        eventDays.includes(date.toISOString()) ? "bg-primary-teal-300 text-white !rounded-full" : "bg-transparent text-black",
        "w-full h-full flex justify-center items-center rounded",
      )}
      {...props}
    >
      {new Date(date).getDate()}
    </div>
  );
}

const EventCalendar = ({
  date,
  setDate,
}: {
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
}) => {
  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={(day) => day && setDate(day)}
      className="rounded-[10px] shadow-md shadow-[#DBE5F066] border w-full max-w-[362px]"
      classNames={{
        month: "w-full",
        head_cell: "text-black w-full text-sm",
        day_today: "bg-primary-teal-100 !text-black hover:!text-black hover:bg-primary-teal-100",
        cell: "bg-transparent w-full text-black",
        day_selected: "bg-primary-teal-100 !text-black hover:",
      }}
      components={{
        DayContent,
      }}
    />
  );
};

export default EventCalendar;
