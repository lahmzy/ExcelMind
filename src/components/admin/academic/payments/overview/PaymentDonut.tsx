import { ChartContainer } from "@/components/ui/chart";
import { moneyFormatter } from "@/lib/utils";
import React from "react";
import { Cell, Label, Pie, PieChart } from "recharts";

interface Props {
  data: { name: string; value: number; color: string }[];

  centeredLabel: string;
}

const PaymentDonut = ({ data, centeredLabel }: Props) => {
  return (
    <div className="relative flex flex-wrap gap-6  md:gap-12 items-center">
      <ChartContainer
        className="h-[200px] w-[200px] mx-auto lg:mx-0"
        config={{
          received: {
            label: "Received",
            color: "#298ECE",
          },
          outstanding: {
            label: "Outstanding",
            color: "#0E3147",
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
                    <g>
                      <image
                        x={(viewBox.cx ?? 0) - 8}
                        y={(viewBox.cy ?? 0) - 28}
                        width="16"
                        height="16"
                        xlinkHref="/icons/lock.svg?height=16&width=16"
                      />
                      <text
                        x={viewBox.cx}
                        y={(viewBox.cy ?? 0) + 10}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="fill-muted-foreground text-xs text-center text-black"
                      >
                        {centeredLabel}
                      </text>
                    </g>
                  );
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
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
    </div>
  );
};

export default PaymentDonut;
