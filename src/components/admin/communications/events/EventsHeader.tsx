import React from "react";
import CreateEvent from "./CreateEvent";

const EventsHeader = () => {
  return (
    <div className="flex gap-4 flex-wrap justify-between items-center">
      <div className="">
        <h2 className="mb-2 font-bold text-2xl text-black">School Events</h2>
        <p className="font-medium text-base text-grey-500">Manage and organize school events</p>
      </div>
      <CreateEvent />
    </div>
  );
};

export default EventsHeader;
