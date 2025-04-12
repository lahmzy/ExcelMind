import React, { FC } from "react";

export interface GuageCardProps {
  status: string;
  amount: number;
  bgColor: "green" | "yellow" | "red";
}

const GuageCard: FC<GuageCardProps> = ({ bgColor, status, amount }) => {
  return (
    <div className="flex gap-2 items-start">
      <span
        className={`inline-block h-3 w-3 rounded-[3px] ${bgColor === "green" ? "bg-success-green" : bgColor === "yellow" ? "bg-warning-yellow" : "bg-error-red"} `}
      ></span>
      <div className="flex flex-col gap-1 -mt-1">
        <span className="text-sm font-medium text-grey-500">{status}</span>
        <h4 className="font-bold text-lg text-[#090909]">{amount}</h4>
      </div>
    </div>
  );
};

export default GuageCard;
