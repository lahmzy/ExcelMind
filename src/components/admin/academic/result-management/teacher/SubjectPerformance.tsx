"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Separator } from "@/components/ui/separator";
import { countGrades } from "@/lib/utils";
import { FC } from "react";
import { Bar, BarChart, CartesianGrid, Cell, LabelList, XAxis, YAxis } from "recharts";
import useTermSession from "@/store/attendance-store";


// for static UI Data Before Integration, also doubles as definition terms below the bar chart

const chartData = [
  { grade: "Grade A", amount: 18, color: "#4BB543" },
  { grade: "Grade B", amount: 14, color: "#298ECE" },
  { grade: "Grade C", amount: 4, color: "#F29E0D" },
  { grade: "Grade D", amount: 3, color: "#EB6449" },
  { grade: "Grade F", amount: 7, color: "#DB4A35" },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;


interface SubjectCardProp{
  grades:string[]
}

function SubjectChart({grades}:SubjectCardProp) {

  const rawData = countGrades(grades);

  
  const colorMap: Record<string,string> = {
  "Grade A":"#4BB543","Grade B":"#298ECE",
  "Grade C":"#F29E0D","Grade D":"#EB6449","Grade F":"#DB4A35",
};


  const coloredData = rawData.map(d => ({
  ...d,
  color: colorMap[d.grade],
}));


  return (
    <ChartContainer config={chartConfig}>
      <BarChart
        accessibilityLayer
        data={coloredData}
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
        <Bar dataKey="amount" fill="#8884d8" radius={[100, 100, 0, 0]}>
          {coloredData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
          <LabelList position="insideTop" className="fill-foreground font-medium text-base text-[#000]" fontSize={12} />
        </Bar>
      </BarChart>
    </ChartContainer>
  );
}

interface SubjectPerformanceProp{
  grades:string[]
}


const SubjectPerformance:FC<SubjectPerformanceProp> = ({grades}) => {

  console.log(grades)

  const {term} = useTermSession()

  // To be used when Data is Available
  
  return (
    <Card className="rounded-[10px] border border-grey-200">
      <CardHeader>
        <CardTitle className="text-center font-bold text-base tracking-[0%] text-black mb-4">
          {term?.termLabel === "Term 1" ? "First term" : term?.termLabel === "Term 2" ? "Second Term" : term?.termLabel === "Term 3" ? "Third Term" : ""} student’s performance result summary
        </CardTitle>
        <Separator />
      </CardHeader>
      <CardContent className="flex flex-col h-full w-full px-0">
        <div className="gap-6 w-full">
          <div className="">
            <SubjectChart grades={grades} />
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
                  Grade C <span className="font-normal">(50% - 59%)</span>
                </p>}
                {item.grade === "Grade D" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade D <span className="font-normal">(40% - 49%)</span>
                </p>}
                {item.grade === "Grade F" && <p className="text-xs tracking-[0%] font-medium text-black">
                  Grade F <span className="font-normal">(0% - 39%)</span>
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
