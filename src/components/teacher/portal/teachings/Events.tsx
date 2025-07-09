"use client";

import CreateEvent from "@/components/admin/communications/events/CreateEvent";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { Events as EventType, useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { cn } from "@/lib/utils";
import { Add } from "iconsax-react";
import { Clock, MapPin } from "lucide-react";
import moment from "moment";
import React, { useMemo, useState } from "react";
import type { DayProps } from "react-day-picker";

type CustomDayProps = DayProps & {
  events?: EventType[];
  onDateClick: (date: Date, events: EventType[], element: HTMLElement) => void;
  onDateHover: (date: Date, events: EventType[], element: HTMLElement | null) => void;
};

function DayContent({ day, events, onDateClick, onDateHover }: CustomDayProps) {
  const date = day.date;
  const dayEvents = useMemo(() => {
    const dateStr = moment(date).format("YYYY-MM-DD");
    return events?.filter((event) => moment(event.date).format("YYYY-MM-DD") === dateStr) || [];
  }, [events, date]);

  const colors = ["#49D3FF", "#23DDB0", "#EB421D", "#F545E4", "#6E26E3", "#24B7C9"];
  const randomColor = useMemo(() => colors[Math.floor(Math.random() * colors.length)], [date]);

  const handleClick = (e: React.MouseEvent) => {
    if (dayEvents.length > 0) {
      e.stopPropagation();
      onDateClick(date, dayEvents, e.currentTarget as HTMLElement);
    }
  };

  const handleMouseEnter = (e: React.MouseEvent) => {
    if (dayEvents.length > 0) {
      onDateHover(date, dayEvents, e.currentTarget as HTMLElement);
    }
  };

  const handleMouseLeave = () => {
    if (dayEvents.length > 0) {
      onDateHover(date, [], null);
    }
  };

  return (
    <div
      className={cn(
        dayEvents.length > 0 ? `text-white !rounded-full cursor-pointer hover:opacity-80` : "bg-transparent text-black",
        "w-full h-full flex justify-center items-center rounded transition-opacity",
      )}
      style={dayEvents.length > 0 ? { backgroundColor: randomColor } : undefined}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {new Date(date).getDate()}
    </div>
  );
}

const Events = () => {
  const [date, setDate] = React.useState<Date | undefined>();
  const [selectedDateEvents, setSelectedDateEvents] = useState<EventType[]>([]);
  const [showEventPopup, setShowEventPopup] = useState(false);
  const [popupAnchor, setPopupAnchor] = useState<HTMLElement | null>(null);
  const [isClickMode, setIsClickMode] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);

  const { events, loading } = useSchoolEvents({
    sort: {
      field: "date",
      order: "ASC",
    },
  });

  const handleDateClick = (clickedDate: Date, dayEvents: EventType[], element: HTMLElement) => {
    // Clear any hover timeout
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }

    setDate(clickedDate);
    setSelectedDateEvents(dayEvents);
    setPopupAnchor(element);
    setShowEventPopup(true);
    setIsClickMode(true);
  };

  const handleDateHover = (hoveredDate: Date, dayEvents: EventType[], element: HTMLElement | null) => {
    // Don't show hover popup if already in click mode
    if (isClickMode) return;

    // Clear existing timeout
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }

    if (dayEvents.length > 0 && element) {
      // Show popup immediately on hover
      setDate(hoveredDate);
      setSelectedDateEvents(dayEvents);
      setPopupAnchor(element);
      setShowEventPopup(true);
    } else {
      // Hide popup with slight delay when leaving
      const timeout = setTimeout(() => {
        if (!isClickMode) {
          setShowEventPopup(false);
        }
      }, 200);
      setHoverTimeout(timeout);
    }
  };

  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0 items-center flex-row gap-4 justify-between">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Events</CardTitle>
        <CreateEvent>
          <Button className="rounded-full p-0 size-8 bg-grey-100 flex items-center justify-center">
            <Add size={16} color="#094989" />
          </Button>
        </CreateEvent>
      </CardHeader>
      <Separator />
      <CardContent className="p-0 relative">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(day) => {
            if (day) setDate(day);
          }}
          className="rounded-[10px] shadow-md shadow-[#DBE5F066] border w-full max-w-[362px]"
          classNames={{
            month: "w-full",
            head_cell: "text-black w-full text-sm",
            day_today: "bg-primary-teal-100 !text-black hover:!text-black hover:bg-primary-teal-100",
            cell: "bg-transparent w-full text-black",
            day_selected: "bg-primary-teal-100 !text-black hover:",
          }}
          components={{
            Day: (props) => (
              <DayContent events={events} onDateClick={handleDateClick} onDateHover={handleDateHover} {...props} />
            ),
          }}
        />

        {showEventPopup && popupAnchor && (
          <Popover
            open={showEventPopup}
            onOpenChange={(open) => {
              if (!open) {
                setShowEventPopup(false);
                setIsClickMode(false);
                if (hoverTimeout) {
                  clearTimeout(hoverTimeout);
                  setHoverTimeout(null);
                }
              }
            }}
          >
            <PopoverTrigger asChild>
              <div
                style={{
                  position: "absolute",
                  left: popupAnchor.offsetLeft + popupAnchor.offsetWidth / 2,
                  top: popupAnchor.offsetTop + popupAnchor.offsetHeight / 2,
                  width: 1,
                  height: 1,
                  pointerEvents: "none",
                }}
              />
            </PopoverTrigger>
            <PopoverContent
              className="w-80 p-4"
              align="start"
              side="right"
              sideOffset={15}
              onMouseEnter={() => {
                // Cancel any pending hide timeout when entering popup
                if (hoverTimeout) {
                  clearTimeout(hoverTimeout);
                  setHoverTimeout(null);
                }
              }}
              onMouseLeave={() => {
                // Only auto-hide if not in click mode
                if (!isClickMode) {
                  const timeout = setTimeout(() => {
                    setShowEventPopup(false);
                  }, 200);
                  setHoverTimeout(timeout);
                }
              }}
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <h4 className="font-semibold text-sm">{date && moment(date).format("MMMM D, YYYY")}</h4>
                  <Badge variant="secondary" className="text-xs">
                    {selectedDateEvents.length} event{selectedDateEvents.length !== 1 ? "s" : ""}
                  </Badge>
                </div>

                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {selectedDateEvents.map((event, index) => (
                    <div key={event.id} className="space-y-1 pb-2 border-b last:border-0">
                      <h5 className="font-medium text-sm">{event.title}</h5>

                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <Clock className="w-3 h-3" />
                        <span>
                          {event.startTime} - {event.endTime}
                        </span>
                      </div>

                      {event.location && (
                        <div className="flex items-center gap-2 text-xs text-gray-600">
                          <MapPin className="w-3 h-3" />
                          <span>{event.location}</span>
                        </div>
                      )}

                      {event.description && <p className="text-xs text-gray-600 line-clamp-2">{event.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </CardContent>
    </Card>
  );
};

export default Events;
