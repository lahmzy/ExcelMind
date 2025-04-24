import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

interface CompletedProgressProps{
    correctAnswer: number
    totalQuestion: number
}

const AssignmentCompletedProgress:FC<CompletedProgressProps> = ({correctAnswer,totalQuestion}) => {

    const data = [
        { name: "Correct", value: correctAnswer ||0 , color: "#776DDE" },
        { name: "Total", value: correctAnswer ||0 , color: "#CAE4F4" },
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
      <p className="font-bold text-black text-2xl">87%</p>
    <p className="text-[#666666] text-base font-medium">{`${correctAnswer}/${totalQuestion}`}</p>
    </div>
  </div>
  )
}

export default AssignmentCompletedProgress
