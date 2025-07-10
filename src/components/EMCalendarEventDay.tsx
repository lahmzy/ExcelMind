import { Events } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { cn } from "@/lib/utils";
import moment from "moment";
import React, { useMemo } from "react";
import { DayProps } from "react-day-picker";

type CustomDayProps = DayProps & {
  events?: Events[];
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  selectedDate: Date | undefined;
};

const EMCalendarEventDay = React.memo(function EMCalendarEventDay({
  day,
  events,
  setDate,
  selectedDate,
  ...props
}: CustomDayProps) {
  const eventDays = useMemo(() => {
    return events?.map((event) => moment(event.date).format("YYYY-MM-DD"));
  }, [events?.length]);

  const date = day.date;

  const colors = ["#49D3FF", "#23DDB0", "#EB421D", "#F545E4", "#6E26E3", "#24B7C9"];
  const randomColor = useMemo(() => colors[Math.floor(Math.random() * colors.length)], [date]);
  const hasEvent = eventDays?.includes(moment(date).format("YYYY-MM-DD"));
  const isToday = moment(date).isSame(moment(), "day");
  const isSelected = moment(selectedDate).isSame(moment(date), "day");

  return (
    <td className="block size-full">
      <button
        onClick={() => setDate(date)}
        className={cn(
          eventDays?.includes(moment(date).format("YYYY-MM-DD")) ? `text-white !rounded-full` : "bg-transparent text-black",
          isToday && "bg-primary-teal-100 !text-black hover:!text-black hover:bg-primary-teal-100",
          isSelected && "bg-primary-teal-100 !text-black",
          "w-full h-full flex justify-center p-2 items-center rounded",
        )}
        style={hasEvent ? { backgroundColor: randomColor } : undefined}
      >
        {date.getDate()}
      </button>
    </td>
  );
});

export default EMCalendarEventDay;
