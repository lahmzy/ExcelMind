import { Button } from "@/components/ui/button";
import React from "react";
import CreateEvent from "./CreateEvent";

const EventsHeader = () => {
  return (
    <div className="flex gap-4 flex-wrap justify-between items-center">
      <div className="">
        <h2 className="mb-2 font-bold text-2xl text-black">School Events</h2>
        <p className="font-medium text-base text-grey-500">Manage and organize school events</p>
      </div>
      <CreateEvent>
        <Button className="font-medium text-base text-white bg-primary-blue-300 rounded-[5px] py-[14px] px-4">
          <span>Create Event</span>
        </Button>
      </CreateEvent>
    </div>
  );
};

export default EventsHeader;
