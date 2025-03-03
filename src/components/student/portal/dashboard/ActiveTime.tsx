"use client";

import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import React from "react";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from "recharts";

const chartData = [
  { month: "Sun", desktop: 186, color: "#2F327D" },
  { month: "Mon", desktop: 305, color: "#2F327D" },
  { month: "Tue", desktop: 237, color: "#2F327D" },
  { month: "Wed", desktop: 173, color: "#2F327D" },
  { month: "Thur", desktop: 173, color: "#2F327D" },
  { month: "Fri", desktop: 173, color: "#2F327D" },
  { month: "Sat", desktop: 173, color: "#2F327D" },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;

const ActiveTime = () => {
  return (
    <div className="bg-white border border-grey-200 shadow-sm rounded-xl p-4 space-y-6">
      <div className="flex justify-between items-center">
        <span className="font-bold text-sm tracking-[0.19px] text-[#111827]">Active time</span>
        <Select defaultValue="7">
          <SelectTrigger className="w-fit bg-[#EDEBF9] text-xs tracking-[0.19px] text-black font-bold">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7">Last 7 Weeks</SelectItem>
            <SelectItem value="14">Last 2 Weeks</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div>
        <TimeChart />
      </div>
    </div>
  );
};

function TimeChart() {
  return (
    <ChartContainer config={chartConfig}>
      <BarChart
        accessibilityLayer
        data={chartData}
        margin={{
          top: 20,
        }}
      >
        {/* <CartesianGrid vertical={false} horizontal={false} /> */}
        <XAxis dataKey="month" tickLine={false} tickMargin={10} axisLine={false} tickFormatter={(value) => value.slice(0, 3)} />
        {/* <YAxis tickLine={false} /> */}
        <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
        <Bar dataKey="desktop" fill="#8884d8" radius={[100, 100, 0, 0]}>
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          {/* <LabelList position="insideTop" className="fill-foreground font-medium text-base text-[#000]" fontSize={12} /> */}
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}
export default ActiveTime;
