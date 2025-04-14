import React, { FC } from 'react'
import { Clock4 } from 'lucide-react'

interface CardProps {
    subjectTitle: string,
    startTime?: string,
    endTime?:string
    timeRange?: string
}

const DetailTableCard:FC<CardProps> = ({subjectTitle,startTime,endTime,timeRange}) => {
  return (
    <div className='px-3 py-3 min-w-[200px] rounded-[8px] flex flex-col gap-3'>
    <h3 className='text-xs text-em-black font-medium'>{subjectTitle}</h3>
    <div className='flex items-center gap-2 bg-grey-100 px-3 py-2 rounded-[100px]'>
     <Clock4 size={13} className='text-primary-blue-300 ' />
     <p className='flex items-center gap-2'>
     <span className='inline-block text-grey-500 font-medium text-xs  whitespace-nowrap'>{timeRange} -</span>
     {/* <span className='inline-block text-grey-500 font-medium text-xs  whitespace-nowrap'>{endTime}</span> */}
     </p>
    </div>
   </div>
  )
}

export default DetailTableCard