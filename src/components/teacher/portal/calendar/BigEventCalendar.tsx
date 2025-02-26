"use client";

import EventCard from "@/components/admin/communications/events/EventCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogOverlay, DialogTitle } from "@/components/ui/dialog";
import { Back, CloseCircle, Edit2, Trash } from "iconsax-react";
import { X } from "lucide-react";
import moment from "moment";
import Image from "next/image";
import React, { useCallback, useMemo, useState } from "react";
import { Calendar, momentLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";
import CalendarToolbar from "./CalendarToolbar";

const localizer = momentLocalizer(moment);

export interface EventType {
  id: string;
  startTime: Date;
  endTime: Date;
  title: string;
  status: string;
  zoomLink?: string;
}

function DayViewToolBar({
  setView,
}: {
  setView: React.Dispatch<React.SetStateAction<"month" | "week" | "work_week" | "day" | "agenda">>;
}) {
  return (
    <div className="mb-6">
      <Button onClick={() => setView("month")} className="border-none bg-transparent p-0 shadow-none hover:bg-transparent">
        <Back size={24} className="text-base_black" />
      </Button>
    </div>
  );
}

const events = [
  {
    id: "1",
    startTime: new Date(),
    endTime: new Date(),
    title: "Test date",
    status: "",
  },
  {
    id: "2",
    startTime: new Date(),
    endTime: new Date(),
    title: "Test Event",
    status: "",
  },
];
const BigEventsCalendar = () => {
  const [view, setView] = useState<"month" | "week" | "work_week" | "day" | "agenda">("month");
  const [date, setDate] = useState("");
  const [selectedDate, setSelectedData] = useState(new Date());
  const [open, setOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<EventType>();
  const [openInfo, setOpenInfo] = useState(false);

  function onEventClick(event: EventType) {
    setSelectedEvent(event);
    setOpenInfo(true);
  }

  return (
    <div className="h-full">
      <div className="h-full overflow-x-auto sm:overflow-x-hidden bg-white p-4 rounded-lg">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="startTime"
          endAccessor="endTime"
          titleAccessor="title"
          components={{
            toolbar: (val) => <CalendarToolbar toolbar={val} setView={setView} />,
          }}
          view={view}
          onView={setView}
          date={selectedDate}
          onNavigate={setSelectedData}
          onSelectEvent={onEventClick}
          selectable
          min={new Date()}
          onSelectSlot={(options) => {
            const formattedDate = moment(options.start).format("MM-DD-YYYY");
            setDate(formattedDate);
            setOpen(true);
          }}
        />
      </div>
      <EventInfo open={openInfo} setOpen={setOpenInfo} />
    </div>
  );
};

function EventInfo({ open, setOpen }: { open: boolean; setOpen: React.Dispatch<React.SetStateAction<boolean>> }) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogOverlay className="bg-[#000]/90">
        <DialogContent showCloseButton={false} className="bg-transparent flex gap-4 p-0 border-none shadow-none min-w-[700px]">
          <div className="flex justify-end ">
            <DialogClose className="bg-white rounded-full size-10 flex justify-center items-center">
              <X size={20} color="#506375" />
            </DialogClose>
          </div>
          <div className="bg-white rounded-[20px] px-8 py-12 max-h-[90vh] overflow-y-auto">
            <DialogTitle className="sr-only">Event Info</DialogTitle>
            <div className="flex justify-end gap-10 items-center">
              <div className="flex gap-4">
                <Edit2 size={24} color="#566676" />
                <Trash size={24} color="#566676" />
              </div>
              <CloseCircle size="24" color="#566676" />
            </div>
            <EventDetails />
          </div>
        </DialogContent>
      </DialogOverlay>
    </Dialog>
  );
}

function EventDetails() {
  return (
    <div className="w-full max-w-[826px] rounded-lg">
      <div className="flex flex-row justify-between pt-4 gap-4 pb-2">
        <div className="flex items-center gap-4">
          <div className="w-[50px] uppercase rounded-[5px] text-xs leading-[16.3px] px-3 py-2 text-white bg-primary-teal-300 text-center">
            {moment().format("MMM D")}
          </div>
          <div className="space-y-[6px]">
            <div className="flex items-center gap-[6px]">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  opacity="0.2"
                  d="M5.98486 11C8.74629 11 10.9849 8.76142 10.9849 6C10.9849 3.23858 8.74629 1 5.98486 1C3.22344 1 0.984863 3.23858 0.984863 6C0.984863 8.76142 3.22344 11 5.98486 11Z"
                  fill="#24B7C9"
                />
                <path
                  d="M5.99977 8.11281C7.16785 8.11281 8.11477 7.16589 8.11477 5.99781C8.11477 4.82973 7.16785 3.88281 5.99977 3.88281C4.83168 3.88281 3.88477 4.82973 3.88477 5.99781C3.88477 7.16589 4.83168 8.11281 5.99977 8.11281Z"
                  fill="#24B7C9"
                />
              </svg>
              <span className="font-medium text-xs text-black">Today</span>
            </div>

            <p className="font-medium text-base text-black">School Live Choir</p>
            <p className="font-medium text-xs text-grey-500">{`${moment().format("HH:mm A")} - ${moment().format("HH:mm A")}`}</p>
          </div>
        </div>
      </div>
      <div className="space-y-2 pb-4">
        <p className="text-sm text-black leading-[18.9px]">
          This is to remind all parents that the school resumes on the 6th of September, 2024 and you are required to pay all the
          fees on or before the 24th
        </p>
        <div className="flex gap-2 items-center">
          <Image src="/icons/location.png" alt="location pin" width={16} height={16} className="size-4" />
          <span className="text-xs font-medium text-grey-500 leading-[16.2px]">School Auditorium</span>
        </div>
        <div className="flex gap-2 items-center">
          <Image src="/icons/people-teal.png" alt="location pin" width={16} height={16} className="size-4" />
          <Badge className="bg-grey-100 rounded-[5px] p-1 px-2">
            <span className="font-medium text-[10px] text-grey-500">JSS 1 - GOLD</span>
          </Badge>
        </div>
      </div>
    </div>
  );
}

export default BigEventsCalendar;
