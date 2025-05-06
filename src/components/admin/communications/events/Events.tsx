"use client";

import CustomTabs from "@/components/tabs/Tabs";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import useUserInfo from "@/hooks/useUserInfo";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import React from "react";
import AllEvents from "./AllEvents";
import CalendarEvent from "./CalendarEvent";
import EventCalendar from "./EventCalendar";
import PastEvents from "./PastEvents";
import TodaysEvents from "./TodaysEvents";
import UpcomingEvents from "./UpcomingEvents";

const tabHeader = [
  {
    label: "All Events",
    value: "all",
  },
  {
    label: "Today",
    value: "today",
  },
  {
    label: "Upcoming",
    value: "upcoming",
  },
  {
    label: "Past",
    value: "past",
  },
];

const tabContent = [
  {
    key: "all",
    content: <AllEvents />,
  },
  {
    key: "today",
    content: <TodaysEvents />,
  },
  {
    key: "upcoming",
    content: <UpcomingEvents />,
  },
  {
    key: "past",
    content: <PastEvents />,
  },
];

const Events = () => {
  const user = useUserInfo();

  const [date, setDate] = React.useState<Date | undefined>();
  const { events, loading } = useSchoolEvents({
    sort: {
      field: "date",
      order: "ASC",
    },
  });

  if (loading) {
    return (
      <div className="flex gap-6">
        <div className="basis-1/3">
          <Skeleton className={cn("w-full h-[300px]", user?.role === "teacher" && "bg-white")} />
        </div>
        <div className="basis-2/3">
          <Skeleton className={cn("w-full h-[400px] ", user?.role === "teacher" && "bg-white")} />
        </div>
      </div>
    );
  }
  return (
    <div className="">
      {date !== undefined && (
        <div className="pt-6 flex mb-4 flex-row w-full justify-end px-0">
          <Button
            className="bg-primary-teal-300 rounded-full size-10 flex justify-center items-center"
            onClick={() => setDate(undefined)}
          >
            <X size={20} color="#fff" />
          </Button>
        </div>
      )}
      <div className="flex gap-6 flex-col sm:flex-row">
        <div className="">
          <EventCalendar date={date} setDate={setDate} events={events} />
        </div>
        <div className="flex-1">
          {date === undefined ? (
            <CustomTabs tabHeader={tabHeader} tabContent={tabContent} />
          ) : (
            <CalendarEvent setDate={setDate} date={date} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Events;
