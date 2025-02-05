import { ChartContainer } from "@/components/ui/chart";
import { cn, moneyFormatter } from "@/lib/utils";
import React from "react";
import { Cell, Label, Pie, PieChart } from "recharts";

interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface Props {
  data: { name: string; value: number; color: string }[];
  centeredText?: React.ReactNode;
  centeredLabel?: string;
  chartConfig: ChartConfig;
  ContainerClassName?: string;
  children?: React.ReactNode;
}

const Donut = ({ data, children, chartConfig, centeredLabel, centeredText, ContainerClassName }: Props) => {
  return (
    <div className="relative flex flex-wrap gap-6  md:gap-12 items-center">
      <ChartContainer className={cn("h-[200px] w-[200px] mx-auto lg:mx-0", ContainerClassName)} config={chartConfig}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            startAngle={180}
            endAngle={-180}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} radius={10} />
            ))}
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <Label
                      content={({ viewBox }) => {
                        if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                          return (
                            <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                              <tspan x={viewBox.cx} y={viewBox.cy} className="fill-foreground text-base font-medium text-black">
                                {centeredText ?? ""}
                              </tspan>
                              <tspan
                                x={viewBox.cx}
                                y={(viewBox.cy || 0) + 24}
                                className="fill-muted-foreground text-xs text-center text-black"
                              >
                                {centeredLabel ?? ""}
                              </tspan>
                            </text>
                          );
                        }
                      }}
                    />
                  );
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
      {/* Add custom legend */}
      {children ? (
        children
      ) : (
        <div className="w-full lg:w-fit">
          <div className="flex justify-center lg:justify-start lg:flex-col gap-4">
            {data.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="size-3 rounded-[2px] shrink-0" style={{ backgroundColor: item.color }} />
                <div className="flex-1 flex flex-col">
                  <span className="font-normal text-sm text-black">{item.name}</span>
                  <span className="font-medium text-base text-black">{moneyFormatter(item.value)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Donut;
