import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { cn } from '@/lib/utils';


interface GradeDetailAverageScoreProps{
    classScore: number
    totalScore: number
    className?: string
    index?: number
}

const GradeDetailAverageScore:FC<GradeDetailAverageScoreProps> = ({classScore,totalScore,className,index}) => {
 
     const percentCorrect = (((classScore || 0) / (totalScore ||0)) * 100);
     const percentRemaining = 100 - percentCorrect
    
     const data = [
            { name: "Correct", value: percentCorrect ||0 , color:"#094989" },
            { name: "Total", value: percentRemaining ||0 , color: "#CFE5FC"  },
        ];
    
     const COLORS = data.map((item) => item.color);

      return (
        <div className={cn("relative flex flex-col items-center justify-center",className)}>
        <ResponsiveContainer width={144} height={144}>
          <PieChart>
          <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius="82%" 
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
    
        <div className={`absolute text-center px-1`}>
          <p className={`font-medium flex flex-col items-center text-em-black text-xs text-center`}>
           <span>Class Average</span>
           <span>Score</span>
          </p>
        <p className={`text-[#666666] font-medium`}>{Math.round(percentCorrect)}</p>
        </div>
        
      </div>
      )
}

export default GradeDetailAverageScore
