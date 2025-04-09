import React, { FC } from 'react'

export interface GuageCardProps {
    status: string;
    amount: number;
    bgColor: "green" | "yellow"
  }

const TeacherGuageCard:FC<GuageCardProps> = ({status,amount,bgColor}) => {
  return (
    <div className="flex gap-1 items-start">
      <span
        className={`inline-block h-3 w-3 rounded-[3px] ${bgColor === "green" ? "bg-success-green" : bgColor === "yellow" ? "bg-warning-yellow" : ""} `}
      ></span>
      <div className="flex flex-col gap-1 -mt-1">
        <span className="text-sm font-medium text-grey-500">{status}</span>
        <h4 className="font-bold text-lg text-[#090909]">{amount}</h4>
      </div>
    </div>
  )
}

export default TeacherGuageCard
