"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { PerformanceSummary } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";
import { FC } from "react";
import { Bar, BarChart, CartesianGrid, Cell, Label, LabelList, XAxis, YAxis } from "recharts";

const chartData = [
  { grade: "Grade A", value: 186, color: "#4BB543" },
  { grade: "Grade B", value: 305, color: "#298ECE" },
  { grade: "Grade C", value: 237, color: "#F29E0D" },
  { grade: "Grade D", value: 173, color: "#EB6449" },
];

const chartConfig = {
  desktop: {
    label: "value",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const COLORS = ["#4BB543", "#298ECE", "#F29E0D", "#1ABC9C", "#9B59B6", "#EB6449"];

interface SubjectChartProps {
  performanceSummary?: PerformanceSummary;
}

function SubjectChart({ performanceSummary }: SubjectChartProps) {
  const chartData =
    performanceSummary?.gradeBands.map((band, index) => ({
      grade: band.grade,
      value: band.count,
      color: COLORS[index % COLORS.length],
    })) || [];

  return (
    <ChartContainer config={chartConfig}>
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="grade"
          tick={false} // hides the ticks and labels
          axisLine={false}
        >
          <Label
            value="Grades"
            position="insideBottom"
            offset={0} // or adjust as needed
            
          />
        </XAxis>
        <YAxis
          label={{
            value: "Subjects",
            angle: -90,
            position: "insideLeft",
            offset: 20,
          }}
          tickLine={false}
          domain={[0, 20]}
        />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="value" fill="#8884d8" radius={[100, 100, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          <LabelList position="insideTop" className="fill-foreground font-medium text-base text-[#000]" fontSize={12} />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

interface SubjectPerformanceProp {
  subjectPerformance?: PerformanceSummary;
  isLoading:boolean
}

const SubjectPerformance: FC<SubjectPerformanceProp> = ({ subjectPerformance,isLoading }) => {
  return (
    <Card className="rounded-[10px] border border-grey-200">
      <CardHeader>
        <CardTitle className="text-center font-bold text-base tracking-[0%] text-black mb-4">
          Subjects performance summary
        </CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="">
        <div className="gap-6 items-center">
          <div className="flex-1">
            <SubjectChart performanceSummary={subjectPerformance} />
          </div>
         {isLoading ? <p className="font-medium text-em-black">Loading.. performance legends</p> : <div className="grid grid-cols-2 mt-20 gap-2">
            {subjectPerformance?.gradeBands.map((band, i) => (
              <div className="flex items-center gap-[9px] py-1" key={i}>
                <div className="size-2" style={{ background: COLORS[i % COLORS.length] }}></div>
                <p className="text-[10px] tracking-[0%] font-medium text-black">
                  Grade {band.grade} <span className="font-medium">({band.percentage}%)</span>
                </p>
              </div>
            ))}
          </div>}
        </div>
      </CardContent>
    </Card>
  );
};

export default SubjectPerformance;
