"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Events, useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { Skeleton } from "@mui/material";
import { Calendar, Calendar2 } from "iconsax-react";
import moment from "moment";
import React from "react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-1 pt-[41px] pb-[57px]">
      <Calendar2 size={24} color="#094989" />
      <p className="font-bold text-sm text-center text-grey-400 tracking-[0%]">No Events Added</p>
    </div>
  );
}

function EventItem(event: Events) {
  return (
    <div className="bg-white border-l-2 border-primary-teal-300 p-2 shadow-sm space-y-1">
      <p className="font-medium text-sm tracking-[0%] text-black">{event.title || ""}</p>
      <p className="text-xs text-grey-500 tracking-[0%]">{`${event.startTime || ""}-${event.endTime || ""}`}</p>
    </div>
  );
}

const DailyEvent = () => {
  const { events, loading } = useSchoolEvents({
    filters: {
      startDate: moment().format("YYYY-MM-DD"),
      endDate: moment().format("YYYY-MM-DD"),
    },
    sort: {
      field: "date",
      order: "ASC",
    },
  });
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0 items-center flex-row gap-4 justify-between">
        <div className="flex gap-2">
          <CardTitle className="font-bold text-black tracking-[0%] text-base">Events</CardTitle>
          <Badge className="rounded-[8px] py-1 px-2 bg-primary-blue-300 flex items-center justify-center">
            {events?.length || 0}
          </Badge>
        </div>
        <div className="text-sm flex gap-1 items-center text-gray-500">
          <Calendar size={16} color="#8999A9" />
          <span>Today</span>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="py-0 px-4">
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="w-full h-20" />
            <Skeleton className="w-full h-10" />
            <Skeleton className="w-full h-10" />
          </div>
        ) : events?.length > 0 ? (
          <div className="space-y-2 py-2">{events?.slice(0, 2)?.map((event, i) => <EventItem key={i} {...event} />)}</div>
        ) : (
          <EmptyState />
        )}
      </CardContent>
    </Card>
  );
};

export default DailyEvent;
