import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { AttendanceCountSummary } from '@/store/total-staff-summary-store';



interface TotalStaffAttendancePieGuageProp {
 summary: AttendanceCountSummary
}

const TotalStaffAttendancePieGuage:FC<TotalStaffAttendancePieGuageProp> = ({summary}) => {
    const data = [
        { name: "Present", value: summary?.totalPresent||0, color: "#22C55E" }, // Green
        { name: "Late", value: summary?.totalLate||0, color: "#FACC15" }, // Yellow
        { name: "Absent", value: summary?.totalAbsent||0, color: "#EF4444" }, // 
    ];
    
   
    
    const COLORS = data.map((item) => item.color);
    
  return (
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
            <Cell key={`cell-${index}`} fill={COLORS[index]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>

    {/* Centered Text */}
    <div className="absolute text-center px-1">
      <p className="font-bold text-em-black text-xs">{summary?.total || 0}</p>
      <p className="text-em-black text-lg font-bold">Staff</p>
    </div>
  </div>
  )
}

export default TotalStaffAttendancePieGuage
