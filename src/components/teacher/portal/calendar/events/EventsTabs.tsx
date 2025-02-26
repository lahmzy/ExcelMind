"use client";

import AllEvents from "@/components/admin/communications/events/AllEvents";
import EventCalendar from "@/components/admin/communications/events/EventCalendar";
import PastEvents from "@/components/admin/communications/events/PastEvents";
import TodaysEvents from "@/components/admin/communications/events/TodaysEvents";
import UpcomingEvents from "@/components/admin/communications/events/UpcomingEvents";
import CustomTabs from "@/components/tabs/Tabs";
import React from "react";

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

const EventsTabs = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  return (
    <div>
      <div className="">
        <div className="flex gap-6 flex-col sm:flex-row">
          <div className="bg-white h-fit mt-12">
            <EventCalendar date={date} setDate={setDate} />
          </div>
          <div className="flex-1">
            <CustomTabs tabHeader={tabHeader} tabContent={tabContent} total="3 Events" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventsTabs;
