"use client";

import { Calendar } from "@/components/ui/calendar";
import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { cn } from "@/lib/utils";
import moment from "moment";
import React, { useMemo } from "react";
import { DayContentProps } from "react-day-picker";

interface DayProps extends DayContentProps {
  events?: Events[];
}
function DayContent({ date, events }: DayProps) {
  const eventDays = useMemo(() => {
    return events?.map((event) => moment(event.date).format("YYYY-MM-DD"));
  }, [events?.length]);

  const colors = ["#49D3FF", "#23DDB0","#EB421D", "#F545E4", "#6E26E3", "#24B7C9"];
  const randomColor = useMemo(() => 
    colors[Math.floor(Math.random() * colors.length)],
    [date]
  );

  return (
    <div
      className={cn(
        eventDays?.includes(moment(date).format("YYYY-MM-DD"))
          ? `text-white !rounded-full`
          : "bg-transparent text-black",
        "w-full h-full flex justify-center items-center rounded",
      )}
      style={eventDays?.includes(moment(date).format("YYYY-MM-DD")) 
        ? { backgroundColor: randomColor }
        : undefined}
    >
      {new Date(date).getDate()}
    </div>
  );
}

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
        DayContent: (props) => <DayContent events={events} {...props} />,
      }}
    />
  );
};

export default EventCalendar;
