import React,{FC} from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface PieGuageProp{
  present: number
  absent:number
  late:number
  total:number
}


const PieGuage:FC<PieGuageProp> = ({present,absent,late,total}) => {

  const data = [
    { name: "Present", value: present ||0 , color: "#22C55E" }, // Green
    { name: "Late", value: late||0, color: "#FACC15" }, // Yellow
    { name: "Absent", value: absent ||0, color: "#EF4444" }, // 
];

const COLORS = data.map((item) => item.color);
  return (
    <div className="relative flex flex-col items-center justify-center">
    <ResponsiveContainer width={160} height={160}>
      <PieChart>
      <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius="67%" 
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

    <div className="absolute text-center px-1">
      <p className="font-bold text-em-black text-[17.52px]">{`${Math.round((present/total) * 100)}%`}</p>
    <p className="text-em-black text-[10.51px] font-normal">Attendance</p>
    </div>
  </div>
  )
}

export default PieGuage
