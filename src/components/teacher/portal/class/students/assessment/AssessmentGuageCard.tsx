import React, { FC } from "react";

export interface AssessmentGuageCardProps {
  status: string;
  amount: string;
  bgColor: "green" | "orange" | "red" | "deepBlue" | "lightBlue";
  itemIndex: number;
}

const AssessmentGuageCard: FC<AssessmentGuageCardProps> = ({ bgColor, status, amount, itemIndex }) => {
  return (
    <div className={`flex gap-2 grow items-start pr-4 border-r-grey-300 last:border-r-0 ${itemIndex === 2 ? "border-r-0" : "border-r-[0.5px]"}`}>
      <span
        className={`inline-block h-3 w-3 rounded-[3px] ${bgColor === "green" ? "bg-success-green" : bgColor === "orange" ? "bg-warning-yellow" : bgColor === "red" ? "bg-error-red" : bgColor === "deepBlue" ? "bg-primary-blue-300" : "bg-primary-teal-300"} `}
      ></span>
      <div className="flex flex-col gap-1 -mt-1">
        <span className="text-sm font-medium text-grey-500">{status}</span>
        <h4 className="font-bold text-lg text-[#090909]">{amount}</h4>
      </div>
    </div>
  );
};

export default AssessmentGuageCard;
