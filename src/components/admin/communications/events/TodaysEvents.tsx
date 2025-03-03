"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import moment from "moment";
import React from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const TodaysEvents = () => {
  const { events, loading } = useSchoolEvents({
    filters: { endDate: moment().format("YYYY-MM-DD") },
  });

  return (
    <div className="pt-4">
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
                // const ends = moment(`${event.date} ${event.endTime}`, "YYYY-MM-DD HH:mm");
                // const isOngoing = moment().isBetween(starts, ends);
                const isToday = moment().isSame(event.date, "day");
                return <EventCard key={index} isOngoing={isToday} {...event} />;
              })}
            </div>
          ) : (
            <EmptyList text="No Event Created Yet" />
          )}
        </>
      )}
    </div>
  );
};

export default TodaysEvents;
