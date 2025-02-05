import CustomSelect from "@/components/select/CustomSelect";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChartContainer } from "@/components/ui/chart";
import { Cell, Label, Pie, PieChart } from "recharts";

const data = [
  { name: "Fully paid", value: 90, color: "rgb(102, 187, 106)" },
  { name: "Partially paid", value: 11, color: "rgb(255, 167, 38)" },
  { name: "Not paid", value: 20, color: "rgb(238, 238, 238)" },
];

const totalStudents = data.reduce((sum, item) => sum + item.value, 0);

const ClassPayment = () => {
  return (
    <Card className="border border-grey-100 shadow-[#DBE5F066] shadow-lg rounded-[10px] max-w-[595px]">
      <CardHeader>
        <div className="flex items-center justify-between gap-4 mb-[15px]">
          <div className="flex gap-3 items-center">
            <span className="font-bold text-black text-base">Class Payment</span>
          </div>
          <CustomSelect label="Class: " options={[{ label: "Jss 1 - Gold", value: "1-gold" }]} />
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        <div>
          <div className="relative">
            <ChartContainer
              className="size-[200px] mx-auto"
              config={{
                fullypaid: {
                  label: "Fully paid",
                  color: "rgb(102, 187, 106)",
                },
                partiallypaid: {
                  label: "Partially paid",
                  color: "rgb(255, 167, 38)",
                },
                notpaid: {
                  label: "Not paid",
                  color: "rgb(238, 238, 238)",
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
                              {totalStudents}
                            </tspan>
                            <tspan
                              x={viewBox.cx}
                              y={(viewBox.cy || 0) + 24}
                              className="fill-muted-foreground text-xs text-center text-black"
                            >
                              Total Students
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
                    <span className="font-medium text-sm text-black">{item.value} Students</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ClassPayment;
