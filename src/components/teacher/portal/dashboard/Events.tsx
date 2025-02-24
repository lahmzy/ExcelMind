import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Add } from "iconsax-react";
import React from "react";

function EventCalendar() {
  return <Calendar className="w-full" />;
}

const Events = () => {
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0 items-center flex-row gap-4 justify-between">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Events</CardTitle>
        <div className="size-8 rounded-full bg-grey-100 flex items-center justify-center">
          <Add size={16} color="#094989" />
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EventCalendar />
      </CardContent>
    </Card>
  );
};

export default Events;
