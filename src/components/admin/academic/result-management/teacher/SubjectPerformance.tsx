"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";

import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from "recharts";

const chartData = [
  { grade: "Grade A", desktop: 18, color: "#4BB543" },
  { grade: "Grade B", desktop: 14, color: "#298ECE" },
  { grade: "Grade C", desktop: 4, color: "#F29E0D" },
  { grade: "Grade D", desktop: 3, color: "#EB6449" },
  { grade: "Grade F", desktop: 7, color: "#DB4A35" },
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
        <XAxis
          label={{
            value: "Grades",
            position: "Bottom", // you can also do 'insideBottom', 'insideBottomRight', etc.
            offset: 0, // tweak as needed to move it up/down
          }}
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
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
          First term student’s performance result summary
        </CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="flex flex-col h-full w-full px-0">
        <div className="gap-6 w-full">
          <div className="">
            <SubjectChart />
          </div>
          <div className="grid grid-cols-2 px-6 mt-8">
            {chartData.map((item, i) => (
              <div className="flex items-center gap-[9px] py-1" key={i}>
                <div className="size-2" style={{ background: item.color }}></div>
                {item.grade === "Grade A" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade A <span className="font-normal">(70% - 100%)</span>
                </p>}
                {item.grade === "Grade B" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade B <span className="font-normal">(60% - 69%)</span>
                </p>}
                {item.grade === "Grade C" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade B <span className="font-normal">(50% - 59%)</span>
                </p>}
                {item.grade === "Grade D" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade B <span className="font-normal">(40% - 49%)</span>
                </p>}
                {item.grade === "Grade F" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade B <span className="font-normal">(0% - 39%)</span>
                </p>}
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SubjectPerformance;
