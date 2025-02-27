import React, { FC } from 'react'

export interface AttendanceCardProp {
    media: 'Live Class' | "Recorded"
    status: "Present" | "Absent" | "Late"
    weekDay: string
    instructor: string
    date: string
    time:string
}

const AttendanceCard:FC<AttendanceCardProp> = ({media,status,weekDay,instructor,date,time}) => {
  return (
    <div className='flex justify-between items-center px-4 pb-4 pt-1 border-b last:border-b-0 border-b-grey-300'>
      <div className='flex flex-col gap-1'>
      <div className='flex gap-2 items-center'>
        <h3 className='text-em-black font-medium text-xs'>{weekDay}</h3>
        <span className={`inline-block text-[10px] font-medium px-2 py-[1px] rounded-sm ${media === "Live Class" ? "text-primary-blue-300 bg-primary-blue-100" : ""}`}>{media}</span>
      </div>
      <p className='text-em-black font-medium text-xs'>{instructor}</p>
      <p className='text-em-black font-medium text-xs'>{`${date}, ${time}`}</p>
      </div>
      <p className={` ${status === "Present" ? "text-success-green" : status === "Late" ? "text-warning-yellow" : "text-error-red"}`}>{status}</p>
    </div>
  )
}

export default AttendanceCard
