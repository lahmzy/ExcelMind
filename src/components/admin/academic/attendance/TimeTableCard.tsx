import React, { FC } from 'react'
import { Clock4 } from 'lucide-react'

interface CardProps {
    subjectTitle: string,
    startTime: string,
    endTime:string
}

const TimeTableCard:FC<CardProps> = ({subjectTitle,startTime,endTime}) => {
  return (
   <div className='bg-background px-3 py-3 min-w-[200px] rounded-[8px] border-grey-200 border-[0.5px] flex flex-col gap-3'>
    <h3 className='text-sm text-em-black font-bold'>{subjectTitle}</h3>
    <div className='flex items-center gap-2 bg-grey-100 px-3 py-2 rounded-[100px]'>
     <Clock4 size={15} className='text-primary-blue-300 ' />
     <p className='flex items-center gap-2'>
     <span className='inline-block text-grey-500 font-medium text-sm leading-[18.9px] whitespace-nowrap'>{startTime} -</span>
     <span className='inline-block text-grey-500 font-medium text-sm leading-[18.9px] whitespace-nowrap'>{endTime}</span>
     </p>
    </div>
   </div>
  )
}

export default TimeTableCard