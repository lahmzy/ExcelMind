import React from "react";
import EmptyList from "./EmptyList";
import EventCard from "./EventCard";

const PastEvents = () => {
  const isEmpty = false;
  return (
    <div className="pt-4">
      {isEmpty ? (
        <EmptyList text="No Past Event" />
      ) : (
        <div className="space-y-[18px]">
          <EventCard isPast />
        </div>
      )}
    </div>
  );
};

export default PastEvents;
