"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import moment from "moment";
import React, { useEffect, useMemo } from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const TodaysEvents = () => {
  const { events, loading, refetch } = useSchoolEvents({
    filters: { startDate: moment().format("YYYY-MM-DD"), endDate: moment().format("YYYY-MM-DD") },
  });

  useEffect(() => {
    const handleFocus = () => {
      refetch();
    };

    window.addEventListener("focus", handleFocus);
    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, [refetch]);

  const result = useMemo(() => {
    return events.filter((event) => moment().isSame(moment(event.date)));
  }, [events.length]);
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
          {result && result.length > 0 ? (
            <div className="space-y-[18px]">
              {result.map((event, index) => {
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
