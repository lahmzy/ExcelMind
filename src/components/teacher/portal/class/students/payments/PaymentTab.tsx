import React from "react";
import { termPaymentData } from "../../classData";
import TermPaymentCard from "./TermPaymentCard";
import PaymentTable from "./PaymentTable";

const PaymentTab = () => {
  return (
    <div className="flex flex-col gap-6">
      <header className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {termPaymentData.map((term, index) => (
          <TermPaymentCard key={index} {...term} />
        ))}
      </header>
      <main className="overview-shadow px-4 py-2 bg-background flex flex-col gap-4 rounded-lg">
        <h3 className="text-em-black font-medium text-sm">Payment History</h3>
        <PaymentTable />
      </main>
    </div>
  );
};

export default PaymentTab;
