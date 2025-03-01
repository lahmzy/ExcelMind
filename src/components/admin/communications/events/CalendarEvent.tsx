import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { SidebarMenuSkeleton } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { cn } from "@/lib/utils";
import moment from "moment";
import React from "react";
import CalendarEventCard from "./CalendarEventCard";
import EmptyList from "./EmptyList";
interface Props {
  isOngoing?: boolean;
  isPast?: boolean;
  setDate: React.Dispatch<React.SetStateAction<Date | undefined>>;
  date: Date | undefined;
}
const CalendarEvent = ({ isPast, date }: Props) => {
  const { events, loading } = useSchoolEvents({ filters: { endDate: moment(date).format("YYYY-MM-DD") } });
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
        {loading ? (
          <div className="space-y-[18px]">
            <Skeleton className="w-full h-[200px]" />
            <Skeleton className="w-full h-[200px]" />
            <Skeleton className="w-full h-[200px]" />
          </div>
        ) : (
          <>
            {events && events.length > 0 ? (
              <div className="space-y-[18px]">
                {events.map((event, index) => {
                  const starts = moment(`${event.date} ${event.startTime}`, "YYYY-MM-DD HH:mm");
                  const ends = moment(`${event.date} ${event.endTime}`, "YYYY-MM-DD HH:mm");
                  const isOngoing = moment().isBetween(starts, ends);
                  const isPastEvent = moment().isAfter(event.endTime);

                  return <CalendarEventCard key={index} isOngoing={isOngoing} isPast={isPastEvent} {...event} />;
                })}
              </div>
            ) : (
              <EmptyList text="No Event Created Yet" />
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default CalendarEvent;
