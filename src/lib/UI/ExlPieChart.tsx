import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

export interface ExlPieChartData {
  name: string;
  value: number;
  color?: string;
}

interface ChartProps {
  data: ExlPieChartData[];
  innerValue?: string;
  innerLabel?: string;
  showLegend?: boolean;
}

const ExlPieChart = ({ data, innerValue, innerLabel, showLegend }: ChartProps) => {
  return (
    <div className="flex">
      <div className="relative w-[200px] h-[200px] flex flex-col items-center justify-center">
        <ResponsiveContainer width={160} height={160}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="60%"
              outerRadius="100%"
              dataKey="value"
              cornerRadius={5}
              paddingAngle={1}
              stroke="none"
              strokeWidth={0}
              rootTabIndex={-1}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color || "#EF4444"} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Centered Text */}
        <div className="absolute text-center px-1">
          <p className="font-bold text-em-black text-[10px]">{innerValue || ""}</p>
          <p className="text-black text-[8px] font-bold">{innerLabel || ""}</p>
        </div>
      </div>
      <div className=" grid grid-cols-2">{showLegend && data?.map((item, i) => <Legend key={i} {...item} />)}</div>
    </div>
  );
};

export const Legend = ({ name, value, color }: { name: string; value: number; color?: string }) => {
  return (
    <div className="flex gap-[10.42px] items-center">
      <div
        className="w-1 h-5"
        style={{
          backgroundColor: color || "#094989",
        }}
      ></div>
      <div className="flex flex-col gap-[1px]">
        <span className="text-grey-500 font-medium text-xs">{name}</span>
        <span className="font-medium text-xs text-em-black">{value}</span>
      </div>
    </div>
  );
};
export default ExlPieChart;
