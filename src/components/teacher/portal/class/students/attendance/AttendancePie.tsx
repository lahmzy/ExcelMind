"use client"

import { Cell,ResponsiveContainer,PieChart,Pie } from "recharts";

const data = [
    { name: "Present", value: 100, color: "#22C55E" }, // Green
    { name: "Late", value: 15, color: "#FACC15" }, // Yellow
    { name: "Absent", value: 13, color: "#EF4444" }, // 
];

const COLORS = data.map((item) => item.color);
const AttendancePie = () => {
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
           <p className="font-medium text-em-black text-[8.33px]">Attendance</p>
           <p className="font-medium text-em-black text-[8.33px]">Summary</p>
           <p className="text-em-black text-lg font-bold">80%</p>
         </div>
       </div>
  )
}

export default AttendancePie

