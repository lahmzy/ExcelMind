"use client";

import Donut from "@/components/chart/Donut";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { ClassPerformanceSummary } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { FC } from "react";

const chartData = [
  { remark: "Excellent", value: 186, score: "70-100%", totalSubjects: "15", color: "#4BB543" },
  { remark: "Average", value: 237, score: "70-100%", totalSubjects: "15", color: "#F29E0D" },
  { remark: "Poor", value: 173, score: "70-100%", totalSubjects: "15", color: "#EB6449" },
];

const config = {
  excellent: {
    label: "Excellent",
    color: "#4BB543",
  },
  average: {
    label: "Average",
    color: "#F29E0D",
  },
  poor: {
    label: "Poor",
    color: "#EB6449",
  },
} satisfies ChartConfig;


type DonutDatum = {
  remark: string;
  value: number;
  score: string;
  totalSubjects: string;
  color: string;
};

const FALLBACK_COLORS = [
  "#4BB543", // green
  "#F29E0D", // orange
  "#EB6449", // red
  "#3B82F6", // blue
  "#A855F7", // purple
  "#10B981", // teal
] as const;



function mapToDonutData(
  summary?: ClassPerformanceSummary
): DonutDatum[] {
  if (!summary) return [];

  return summary.gradeBands.map((band, i) => {
    // explicit config first
    const override = config[band.label as keyof typeof config];

    console.log(band?.range)
    // pick from FALLBACK_COLORS by index
    const fallback = FALLBACK_COLORS[i % FALLBACK_COLORS.length];

    return {
      remark:        band.label,
      value:         band.count,
      score:         roundRangeString(band.range),
      totalSubjects: String(band.subjectCount),
      color:         override?.color ?? fallback,
    };
  });
}


function roundRangeString(rangeStr: string): string {
  // Handles "75.00-100.00" format
  const parts = rangeStr.split("-");
  if (parts.length !== 2) return rangeStr; // fallback if not in expected format

  const min = Math.round(parseFloat(parts[0]));
  const max = Math.round(parseFloat(parts[1]));

  return `${min} - ${max}%`;
}


interface ClassPerformanceProps {
  classPerformanceSummary?: ClassPerformanceSummary
}

const ClassPerformance:FC<ClassPerformanceProps> = ({classPerformanceSummary}) => {

  console.log(classPerformanceSummary)
   
  const data = mapToDonutData(classPerformanceSummary);
  const centeredText = classPerformanceSummary
    ? `${classPerformanceSummary.averageScore}%`
    : "";

 

  return (
    <Card className="rounded-[10px] border border-grey-200">
      <CardHeader>
        <CardTitle className="text-center font-bold text-base tracking-[0%] text-black mb-4">Class performance summary</CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="">
        <div className="flex gap-6 items-center">
          <div className="flex-1">
            <Donut chartConfig={config} data={data} centeredText={centeredText} centeredLabel="Average Score">
              <div className="flex gap-8">
                <div className="space-y-3 grid gap-x-10 grid-cols-2">
                  {data.map((item, i) => (
                    <div className="flex items-center gap-[9px] py-1" key={i}>
                      <div className="size-3" style={{ background: item.color }}></div>
                      <div className="">
                        <div className="text-sm tracking-[0%] font-medium text-black mb-1">
                          {item.remark} {item.score}
                        </div>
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
