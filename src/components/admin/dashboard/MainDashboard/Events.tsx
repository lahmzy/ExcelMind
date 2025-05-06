import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Events, useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { Add, Calendar, Calendar2 } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import React from "react";
import CreateEvent from "../../communications/events/CreateEvent";

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <Calendar2 size={24} color="#8999A9" />
      <p className="text-grey-400">No Events Added Yet</p>
    </div>
  );
}

function EventCard({ date, title, startTime, endTime }: Events) {
  return (
    <div className="pb-2 border-b border-grey-100">
      <div className="flex items-center gap-4">
        <div className="w-[50px] uppercase rounded-[5px] text-xs leading-[16.3px] px-3 py-2 text-white bg-primary-teal-300 text-center">
          {moment(date).format("MMM D")}
        </div>
        <div className="space-y-[6px]">
          <p className="font-medium text-base text-black">{title || ""}</p>
          <p className="font-medium text-xs text-grey-500">{`${startTime} - ${endTime}`}</p>
        </div>
      </div>
    </div>
  );
}

const EventsList = () => {
  const { loading, events } = useSchoolEvents();
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <Calendar size={24} color="#5FAEDF" />
            <CardTitle className="text-lg text-black font-bold tracking-[0%]">Events</CardTitle>
          </div>
          <CreateEvent>
            <Button className="rounded-full p-0 size-8 bg-primary-blue-100 flex items-center justify-center">
              <Add size={20} color="#107FEF" />
            </Button>
          </CreateEvent>
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-4">
            <Skeleton className="w-full h-10" />
            <Skeleton className="w-full h-10" />
            <Skeleton className="w-full h-10" />
          </div>
        ) : events && events?.length <= 0 ? (
          <EmptyList />
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              {events.slice(0, 4).map((e, i) => (
                <EventCard {...e} key={i} />
              ))}
            </div>
            <div className="flex justify-end">
              <Link href="/admin/communication/events" className="text-sm font-bold text-primary-blue-200 cursor-pointer">
                See all events
              </Link>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default EventsList;
