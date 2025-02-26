"use client"

import { Cell,ResponsiveContainer,PieChart,Pie } from "recharts";

const data = [
    { name: "Total", value: 16, color: "#094989" }, // Green
    { name: "Submitted", value: 10, color: "#24B7C9" }, // Yellow
    { name: "Graded", value: 10, color: "#4BB543" }, // 
    { name: "Not-graded", value: 2, color: "#F8A60A" },
    { name: "Not-submitted", value: 6, color: "#DB4A35" },
];

const COLORS = data.map((item) => item.color);

const AssessmentPie = () => {
  return (
    <div className="relative w-[200px] h-[200px] flex flex-col items-center justify-center">
      <ResponsiveContainer width={140} height={140}>
        <PieChart>
        <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius="84%" 
            outerRadius="100%"
            dataKey="value"
            cornerRadius={5}
            paddingAngle={1}
            stroke="none" 
            strokeWidth={0}
            rootTabIndex={-1}
            
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Centered Text */}
      <div className="absolute text-center px-1">
        <p className="font-medium text-em-black text-[8.33px]">Average</p>
        <p className="font-medium text-em-black text-[8.33px]">Score</p>
        <p className="text-em-black text-lg font-bold">90%</p>
      </div>
    </div>
  );
};

export default AssessmentPie;

