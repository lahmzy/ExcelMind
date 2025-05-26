"use client";

import Donut from "@/components/chart/Donut";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { ClassPerformanceSummary } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { FC } from "react";

const chartData = [
  { remark: "Excellent", value: 186, score: "70-100%", totalSubjects: "15", color: "#4BB543" },
  { remark: "Very Good", value: 237, score: "70-100%", totalSubjects: "15", color: "#F29E0D" },
  { remark: "Poor", value: 173, score: "70-100%", totalSubjects: "15", color: "#EB6449" },
];

const config = {
  excellent: {
    label: "Excellent",
    color: "#4BB543",
  },
  "very good": {
    label: "Very Good",
    color: "#F29E0D",
  },
  poor: {
    label: "Poor",
    color: "#EB6449",
  },
} satisfies ChartConfig;



interface ClassPerformanceProps {
  classPermanceSummary?: ClassPerformanceSummary
}

const ClassPerformance:FC<ClassPerformanceProps> = ({classPermanceSummary}) => {


  return (
    <Card className="rounded-[10px] border border-grey-200">
      <CardHeader>
        <CardTitle className="text-center font-bold text-base tracking-[0%] text-black mb-4">Class performance summary</CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="">
        <div className="flex gap-6 items-center">
          <div className="flex-1">
            <Donut chartConfig={config} data={chartData} centeredText="60%" centeredLabel="Average Score">
              <div className="flex gap-8">
                <div className="space-y-3">
                  {chartData.map((item, i) => (
                    <div className="flex items-center gap-[9px] py-1" key={i}>
                      <div className="size-3" style={{ background: item.color }}></div>
                      <div className="">
                        <p className="text-sm tracking-[0%] font-medium text-black mb-1">
                          Grade A <span className="font-normal">(70% - 100%)</span>
                        </p>
                        <p className="text-sm font-medium text-black tracking-[0%]">{item.totalSubjects} subjects</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {chartData.map((item, i) => (
                    <div className="flex items-center gap-[9px] py-1" key={i}>
                      <div className="size-3" style={{ background: item.color }}></div>
                      <div className="">
                        <p className="text-sm tracking-[0%] font-medium text-black mb-1">
                          Grade A <span className="font-normal">(70% - 100%)</span>
                        </p>
                        <p className="text-sm font-medium text-black tracking-[0%]">{item.totalSubjects} subjects</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Donut>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ClassPerformance;
