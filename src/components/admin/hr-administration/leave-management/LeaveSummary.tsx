import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ExlPieChart, { ExlPieChartData } from "@/lib/UI/ExlPieChart";
import { Activity, PresentionChart } from "iconsax-react";

const data: ExlPieChartData[] = [
  {
    name: "Sick Leave",
    value: 20,
    color: "#4BB543",
  },
  {
    name: "Maternity Leave",
    value: 20,
    color: "#24B7C9",
  },
  {
    name: "Academic Leave",
    value: 20,
    color: "#107FEF",
  },
  {
    name: "Sick Leave",
    value: 20,
    color: "#F8A60A",
  },
];

const LeaveSummary = () => {
  const isEmpty = false;
  return (
    <Card className="border-[0.8px] border-grey-100 shadow-[#DBE5F066] shadow-md">
      <CardHeader className="p-[18.46px]">
        <div className="flex items-center gap-[9.23px]">
          <div className="size-[30.7px] bg-[#CFE5FC80] rounded-full flex justify-center items-center">
            <PresentionChart size={18.46} color="#298ECE" />
          </div>
          <CardTitle className="font-bold text-sm text-black">Leave Summary</CardTitle>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="pb-[34px]">
        {isEmpty ? (
          <div className="grid place-items-center">
            <div className="flex flex-col gap-6 items-center py-5 pb-10">
              <Activity size={24} color="#4BB543" />
              <p className="text-grey-500 font-medium text-base text-center">No Summary Yet</p>
            </div>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <ExlPieChart data={data} innerLabel="Approved Leave" innerValue="200" showLegend />
          </div>
        )}
      </CardContent>
    </Card>
  );
};
export default LeaveSummary;
