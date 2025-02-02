import React from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const UpcomingEvents = () => {
  const isEmpty = false;
  return (
    <div className="pt-4">
      {isEmpty ? (
        <EmptyList text="No Upcoming Event" />
      ) : (
        <div className="space-y-[18px]">
          <EventCard />
          <EventCard />
        </div>
      )}
    </div>
  );
};

export default UpcomingEvents;
