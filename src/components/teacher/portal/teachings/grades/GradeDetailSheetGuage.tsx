import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { cn } from '@/lib/utils';

interface GradeDetailSheetGuageProp{
 className?:string
 totalAssigment:number
 submitted:number
 graded:number
 notGraded:number
 notSubmitted:number
 averageScore:number
}

const GradeDetailSheetGuage:FC<GradeDetailSheetGuageProp> = ({className,averageScore,totalAssigment,submitted,graded,notGraded,notSubmitted}) => {
 
    
     const data = [
            { name: "total", value: totalAssigment , color:"#094989" },
            { name: "submitted", value: submitted ||0 , color: "#24B7C9"  },
            { name: "graded", value: graded , color:"#4BB543" },
            { name: "not-graded", value: notGraded ||0 , color: "#F8A60A"  },
            { name: "not-submitted", value: notSubmitted ||0 , color: "#DB4A35"  }
        ];
    
     const COLORS = data.map((item) => item.color);

      return (
        <div className={cn("relative flex flex-col items-center justify-center",className)}>
        <ResponsiveContainer width={100} height={100}>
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
          <p className={`font-medium flex flex-col items-center text-em-black text-[8.33px] text-center`}>
           <span>Average Score</span>
           <span>Score</span>
          </p>
        <p className={`text-em-black font-bold text-[12.5px]`}>{Math.round(averageScore)}%</p>
        </div>
      </div>
      )
}

export default GradeDetailSheetGuage
