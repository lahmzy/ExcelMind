"use client";

import CreateEvent from "@/components/admin/communications/events/CreateEvent";
import EventCalendar from "@/components/admin/communications/events/EventCalendar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useSchoolEvents } from "@/hooks/graphql/queries/admin/useSchoolEvents";
import { Add } from "iconsax-react";
import React from "react";

const Events = () => {
  const [date, setDate] = React.useState<Date | undefined>();
  const { events, loading } = useSchoolEvents({
    sort: {
      field: "date",
      order: "ASC",
    },
  });
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0 items-center flex-row gap-4 justify-between">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Events</CardTitle>
        <CreateEvent>
          <Button className="rounded-full p-0 size-8 bg-grey-100 flex items-center justify-center">
            <Add size={16} color="#094989" />
          </Button>
        </CreateEvent>
        {/* <div className="size-8 rounded-full bg-grey-100 flex items-center justify-center">
          <Add size={16} color="#094989" />
        </div> */}
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EventCalendar date={date} setDate={setDate} events={events} />
      </CardContent>
    </Card>
  );
};

export default Events;
