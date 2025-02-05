import React from "react";
import TotalIncome from "./TotalIncome";
import EstimatedIncome from "./EstimatedIncome";
import PaymentSummary from "./PaymentSummary";
import ClassPayment from "./ClassPayment";

const Stats = () => {
  return (
    <div className="py-[29px] space-y-6">
      <div className="flex gap-[17px] flex-wrap">
        <div className="">
          <TotalIncome />
        </div>
        <div className="flex-1">
          <EstimatedIncome />
        </div>
      </div>
      <div className="">
        <PaymentSummary />
      </div>
      <div className="">
        <ClassPayment />
      </div>
    </div>
  );
};

export default Stats;
