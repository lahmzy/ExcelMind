import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, Calendar2 } from "iconsax-react";
import React from "react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-1 pt-[41px] pb-[57px]">
      <Calendar2 size={24} color="#094989" />
      <p className="font-bold text-sm text-center text-grey-400 tracking-[0%]">No Events Added</p>
    </div>
  );
}

const DailyEvent = () => {
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 space-y-0 items-center flex-row gap-4 justify-between">
        <div className="flex gap-2">
          <CardTitle className="font-bold text-black tracking-[0%] text-base">Events</CardTitle>
          <Badge className="rounded-[8px] py-1 px-2 bg-primary-blue-300 flex items-center justify-center">0</Badge>
        </div>

        <div className="text-sm flex gap-1 items-center text-gray-500">
          <Calendar size={16} color="#8999A9" />
          <span>Today</span>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EmptyState />
      </CardContent>
    </Card>
  );
};

export default DailyEvent;
