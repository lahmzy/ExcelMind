import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, PresentionChart } from "iconsax-react";

const LeaveStatistics = () => {
  const isEmpty = false;
  return (
    <Card className="border-[0.8px] border-grey-100 shadow-[#DBE5F066] shadow-md">
      <CardHeader className="p-[18.46px]">
        <div className="flex items-center gap-[9.23px]">
          <div className="size-[30.7px] bg-[#CFE5FC80] rounded-full flex justify-center items-center">
            <PresentionChart size={18.46} color="#298ECE" />
          </div>
          <CardTitle className="font-bold text-sm text-black">Leave Statistics</CardTitle>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="">
        {isEmpty ? (
          <div className="grid place-items-center">
            <div className="flex flex-col gap-6 items-center py-5 pb-10">
              <Activity size={24} color="#4BB543" />
              <p className="text-grey-500 font-medium text-base text-center">No Statistics Yet</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-4 gap-4">
            <div className="space-y-2">
              <p className="font-medium text-xs text-grey-500">Requested Leave</p>
              <p className="text-2xl font-bold text-black">20</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-xs text-grey-500">Approved Leave</p>
              <p className="text-2xl font-bold text-black">20</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-xs text-grey-500">Rejected Leave</p>
              <p className="text-2xl font-bold text-black">20</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-xs text-grey-500">Pending Request</p>
              <p className="text-2xl font-bold text-black">20</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
export default LeaveStatistics;
