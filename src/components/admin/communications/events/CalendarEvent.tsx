import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import moment from "moment";
import React from "react";
import CalendarEventCard from "./CalendarEventCard";
interface Props {
  isOngoing?: boolean;
  isPast?: boolean;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  date: Date | undefined;
}
const CalendarEvent = ({ isPast, date }: Props) => {
  return (
    <Card className="shadow-md rounded-lg border border-grey-100 shadow-[#DBE5F066]  relative">
      <CardHeader>
        <Badge
          className={cn(
            "w-fit uppercase font-medium text-white text-base py-2 px-3 rounded-[5px] bg-primary-teal-300",
            isPast && "bg-grey-300 text-grey-400",
          )}
        >
          {moment(date).format("MMMM DD, YYYY - dddd")}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-6 p-6 pt-0 ">
        {[...Array(4)].map((_, i) => (
          <CalendarEventCard key={i} isPast={isPast} />
        ))}
      </CardContent>
    </Card>
  );
};

export default CalendarEvent;
