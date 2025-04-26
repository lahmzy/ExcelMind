import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import useUserInfo from "@/hooks/useUserInfo";
import moment from "moment";
import React, { useEffect, useMemo } from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";
import { cn } from "@/lib/utils";

const PastEvents = () => {
  const { events, loading, refetch } = useSchoolEvents();
  const user = useUserInfo();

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
    return events.filter((event) => moment(moment(`${event.date} ${event.startTime}`, "YYYY-MM-DD hh:mmA")).isBefore(moment()));
  }, [events.length]);

  return (
    <div className="pt-4">
      {loading ? (
        <div className="space-y-[18px]">
          <Skeleton className={cn("w-full h-[200px]", user?.role === "teacher" && "bg-white")} />
          <Skeleton className={cn("w-full h-[200px]", user?.role === "teacher" && "bg-white")} />
          <Skeleton className={cn("w-full h-[200px]", user?.role === "teacher" && "bg-white")} />
        </div>
      ) : (
        <>
          {result && result?.length > 0 ? (
            <div className="space-y-[18px]">
              {result.map((event, index) => {
                return <EventCard key={index} {...event} />;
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

export default PastEvents;
