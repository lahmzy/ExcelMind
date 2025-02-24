"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";

import { TrendingUp } from "lucide-react";
import React from "react";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from "recharts";

const chartData = [
  { month: "January", desktop: 186, color: "#4BB543" },
  { month: "February", desktop: 305, color: "#298ECE" },
  { month: "March", desktop: 237, color: "#F29E0D" },
  { month: "April", desktop: 173, color: "#EB6449" },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

function SubjectChart() {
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
        <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
        <YAxis tickLine={false} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="desktop" fill="#8884d8" radius={[100, 100, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          <LabelList position="insideTop" className="fill-foreground font-medium text-base text-[#000]" fontSize={12} />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

const SubjectPerformance = () => {
  return (
    <Card className="rounded-[10px] border border-grey-200">
      <CardHeader>
        <CardTitle className="text-center font-bold text-base tracking-[0%] text-black mb-4">
          Subjects performance summary
        </CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="">
        <div className="flex gap-6 items-center">
          <div className="flex-1">
            <SubjectChart />
          </div>
          <div className="space-y-3">
            {chartData.map((item, i) => (
              <div className="flex items-center gap-[9px] py-1" key={i}>
                <div className="size-2" style={{ background: item.color }}></div>
                <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade A <span className="font-normal">(70% - 100%)</span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SubjectPerformance;
