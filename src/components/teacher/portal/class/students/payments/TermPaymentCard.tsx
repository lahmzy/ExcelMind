import { Card, CardContent } from "@/components/ui/card";
import React from "react";
import { Clock } from "iconsax-react";
import { Button } from "@/components/ui/button";

export interface TermPaymentCardProps {
  term: string;
  grade: string;
  amount: number;
  dueDate: string;
  status: "Paid" | "Overdue" | "Pending";
}

const TermPaymentCard: React.FC<TermPaymentCardProps> = ({ term, grade, amount, dueDate, status }) => {
  // Dynamic class for status badge
  const statusColors = {
    Paid: "bg-success-green text-white",
    Overdue: "bg-error-red text-white",
    Pending: "bg-warning-yellow text-white",
  };

  return (
    <div className="px-4 py-2 overview-shadow rounded-lg w-full flex">
      <div className="flex flex-col gap-4">
        <h3 className="text-lg text-em-black font-medium">{term}</h3>
        <div className="flex flex-col gap-2">
          <p className="text-sm font-normal text-em-black">Grade {grade}</p>
          <p className="text-2xl font-bold text-[#2F327D]">₦{amount.toLocaleString()}</p>
          <p className="text-xs text-error-red whitespace-nowrap flex items-center gap-1 bg-[#FCE8E3] p-1 rounded-lg">
            <Clock size={16} color="#DB4A35" /> Due Date: {dueDate}
          </p>
        </div>
        <Button className={` h-7 text-xs font-medium rounded-[5px] ${statusColors[status]}`}>{status}</Button>
      </div>
    </div>
  );
};

export default TermPaymentCard;
