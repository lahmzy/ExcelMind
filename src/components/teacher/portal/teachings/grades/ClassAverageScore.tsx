import React, { FC } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { cn } from '@/lib/utils';


interface ClassAverageScoreProps{
    classScore: number
    totalScore: number
    className?: string
    index: number
}

const ClassAverageScore:FC<ClassAverageScoreProps> = ({classScore,totalScore,className,index}) => {



    const percentCorrect = (((classScore || 0) / (totalScore ||0)) * 100);
     const percentRemaining = 100 - percentCorrect
   
       const data = [
           { name: "Correct", value: percentCorrect ||0 , color: index % 3 === 0 ? "#094989" : index % 3 === 1 ? "#24B7C9" : "#F29E0D" },
           { name: "Total", value: percentRemaining ||0 , color: index % 3 === 0 ? "#CFE5FC" : index % 3 === 1 ? "#CFE5FC" : "#FBE4BB" },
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
         <p className={`font-bold flex flex-col items-center text-em-black text-[8.33px] text-center`}>
          <span>Class</span>
          <span>Average</span>
          <span>Score</span>
         </p>
       <p className={`text-[#666666] font-medium`}>{Math.round(percentCorrect)}</p>
       </div>
       
     </div>
     )
}

export default ClassAverageScore
