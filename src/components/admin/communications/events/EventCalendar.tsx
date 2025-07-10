"use client";

import EMCalendarEventDay from "@/components/EMCalendarEventDay";
import { Calendar } from "@/components/ui/calendar";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import React from "react";

const EventCalendar = ({
  date,
  setDate,
  events,
}: {
  date: Date | undefined;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  events?: Events[];
}) => {
  return (
    <Calendar
      mode="single"
      selected={date}
      className="rounded-[10px] shadow-md shadow-[#DBE5F066] border w-full max-w-[362px]"
      classNames={{
        month: "w-full",
        weekday: "text-black w-full text-sm",
        today: "bg-primary-teal-100 !text-black hover:!text-black hover:bg-primary-teal-100",
        day: "bg-transparent w-full text-black h-40",
        selected: "bg-primary-teal-100 !text-black hover:",
      }}
      components={{
        Day: (props) => <EMCalendarEventDay selectedDate={date} setDate={setDate} events={events} {...props} />,
      }}
    />
  );
};

export default EventCalendar;
