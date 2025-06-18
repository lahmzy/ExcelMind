"use client";

import Donut from "@/components/chart/Donut";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowRight, MoneyRecive, RecordCircle } from "iconsax-react";
import Link from "next/link";
import React from "react";
import { ChartContainer } from "@/components/ui/chart";
import { Cell, Label, Pie, PieChart } from "recharts";

// const data = [{ name: "Teachers", value: 70, color: "#107FEF" }];
const config = {
  Teachers: {
    label: "Teachers",
    color: "#107FEF",
  },
};

const data = [
  { name: "Teachers", value: 90, color: "rgb(102, 187, 106)" },
];
const DepartmentSummary = () => {
  return (
    <Card className=" w-full">
      <CardHeader className="space-y-3">
        <div className=" justify-between items-center space-y-3">
          <div className="flex w-fit gap-4 items-center">
            <CardTitle className="text-lg text-black font-bold tracking-[0%]">Department Summary</CardTitle>
          </div>
          <Select>
            <SelectTrigger className="border-[0.5px] max-w-[150px] border-black h-8 rounded-full bg-transparent">
              <SelectValue placeholder="Academic" />
            </SelectTrigger>
            <SelectContent>
              {" "}
              <SelectItem value="kk">njjj</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="flex flex-row items-end justify-between">
        {/* <div className="">
          <Donut chartConfig={config} data={data} centeredText="1" centeredLabel="Position" />
        </div> */}

         <div className="relative flex items-center  w-full">
            <ChartContainer
              className="size-[200px] mx-auto"
              config={{
                fullypaid: {
                  label: "Teachers",
                  color: "rgb(102, 187, 106)",
                },
              }}
            >
              <PieChart>
                <Pie
                  data={data}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  startAngle={90}
                  endAngle={-270}
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} radius={10} />
                  ))}
                  <Label
                    content={({ viewBox }) => {
                      if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                        return (
                          <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                            <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-base font-medium text-black">
                              23
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 24}
                              className="fill-muted-foreground text-xs text-center text-black"
                            >
                              Positions
                            </tspan>
                          </text>
                        );
                      }
                    }}
                  />
                </Pie>
              </PieChart>
            </ChartContainer>

            <div className="mt-4  w-full flex-wrap flex justify-center gap-6">
              {data.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="size-3 shrink-0 rounded-[2px]" style={{ backgroundColor: item.color }} />
                  <div className="flex flex-col gap-1">
                    <span className="font-medium text-sm text-black">{item.name}</span>
                    <span className="font-medium text-sm text-black">{item.value} Staff</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
      </CardContent>
    </Card>
  );
};

export default DepartmentSummary;
