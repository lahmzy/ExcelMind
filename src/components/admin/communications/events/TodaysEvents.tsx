import React from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const TodaysEvents = () => {
  const isEmpty = false;
  return (
    <div className="pt-4">
      {isEmpty ? (
        <EmptyList text="No Event Today" />
      ) : (
        <div className="space-y-[18px]">
          <EventCard isOngoing />
        </div>
      )}
    </div>
  );
};

export default TodaysEvents;
