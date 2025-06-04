import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { cn } from '@/lib/utils';

interface CompletedProgressProps{
    correctAnswer: number
    totalQuestion: number
    className?: string
    solution?: boolean
    progress?: number
}

const AssignmentCompletedProgress:FC<CompletedProgressProps> = ({correctAnswer,totalQuestion,className,solution,progress}) => {

  const percentCorrect = ((28 / 36) * 100);
  const percentRemaining = 100 - percentCorrect

    const data = [
        { name: "Correct", value: percentCorrect ||0 , color: "#776DDE" },
        { name: "Total", value: percentRemaining ||0 , color: "#CAE4F4" },
    ];

    const COLORS = data.map((item) => item.color);
  return (
    <div className={cn("relative flex flex-col items-center justify-center",className)}>
      {solution &&  <h2 className="text-[#6F66DA] font-bold text-xs mb-2">Overall Progress</h2>}
    <ResponsiveContainer width={solution ? 136 :160} height={solution ? 136 :160}>
      <PieChart>
      <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius="72%" 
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

    <div className={`absolute text-center px-1 ${solution && "mt-6"}`}>
      <p className={`font-bold text-black ${solution ? "text-[14.84]" : "text-2xl"}`}>{progress}%</p>
    {/* <p className={`text-[#666666] ${solution ? "text-[9.89px]" : "text-base"} font-medium`}>{`${correctAnswer}/${totalQuestion}`}</p> */}
    </div>
    
  </div>
  )
}

export default AssignmentCompletedProgress
