import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ChartCircle } from "iconsax-react";

function EmptyState() {
  return (
    <div className="flex flex-col justify-center items-center space-y-4 py-4">
      <ChartCircle size={24} color="#F8A60A" />
      <p className="font-medium text-base text-center text-grey-500 tracking-[0%]">No List Yet</p>
    </div>
  );
}

const ClassPerformance = () => {
  return (
    <Card className="rounded-[8px] shadow-none border-none">
      <CardHeader className="p-4">
        <CardTitle className="font-bold text-black tracking-[0%] text-base">Grade 2B Timetable</CardTitle>
      </CardHeader>
      <Separator />
      <CardContent className="p-0">
        <EmptyState />
      </CardContent>
    </Card>
  );
};

export default ClassPerformance;
