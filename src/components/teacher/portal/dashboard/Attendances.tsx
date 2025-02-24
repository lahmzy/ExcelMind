import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Calendar, Chart1 } from "iconsax-react";
import moment from "moment";
import React from "react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-4 py-4">
      <Chart1 size={24} color="#4BB543" />
      <p className="font-medium text-base text-center text-grey-500 tracking-[0%]">No Attendance Report</p>
    </div>
  );
}

const Attendances = () => {
  const startOfWeek = moment().startOf("week").format("D MMM YYYY");
  const endOfWeek = moment().endOf("week").format("D MMM YYYY");
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4 flex-row flex-wrap gap-3 justify-between items-center">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Attendances</CardTitle>
        <div className="text-sm flex gap-2 items-center text-gray-500">
          <Calendar size={16} color="#8999A9" />
          <span>{`${startOfWeek} - ${endOfWeek}`}</span>
        </div>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EmptyState />
      </CardContent>
    </Card>
  );
};

export default Attendances;
