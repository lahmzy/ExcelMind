import React, { FC } from "react";

export interface GradeDetailInfoProps {
  status: string;
  amount: number;
  bgColor: "blue" | "yellow" | "red" | "green" | "lightBlue";
}

const GradeDetailInfo: FC<GradeDetailInfoProps> = ({ bgColor, status, amount }) => {
  return (
    <div className="flex gap-2 items-start">
      <span
        className={`inline-block h-3 w-3 rounded-[3px] ${bgColor === "green" ? "bg-success-green" : bgColor === "yellow" ? "bg-warning-yellow" : bgColor === "blue" ? "bg-primary-blue-300" : bgColor === "lightBlue" ? "bg-[#24B7C9]" : "bg-error-red"} `}
      ></span>
      <div className="flex flex-col gap-1 -mt-1">
        <span className="text-xs font-medium text-grey-500">{status}</span>
        <h4 className="font-bold text-sm text-[#090909]">{amount}</h4>
      </div>
    </div>
  );
};

export default GradeDetailInfo;