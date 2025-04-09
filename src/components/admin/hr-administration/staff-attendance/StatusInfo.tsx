import React, { FC } from 'react'

interface StatusInfoProp {
    status: "Present" | "Absent" | "Late"
    amount : number
}

const StatusInfo:FC<StatusInfoProp> = ({status,amount}) => {
  return (
    <div className='flex gap-[10.42px] items-center'>
      <p className={` w-[6px] h-[30px] ${status === "Present" ? "bg-success-green" : status === "Late" ? "bg-warning-yellow" : "bg-error-red"}`}></p>
      <div className='flex flex-col gap-2'>
        <span className='text-grey-500 font-medium text-xs'>{status}</span>
        <span className='font-medium text-xs text-em-black'>{amount}</span>
      </div>
    </div>
  )
}

export default StatusInfo
