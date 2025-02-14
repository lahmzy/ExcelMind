"use client";

import Donut from "@/components/chart/Donut";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, MoneyRecive, RecordCircle } from "iconsax-react";
import Link from "next/link";
import React from "react";

const data = [
  { name: "Received", value: 70, color: "#298ECE" },
  { name: "Outstanding", value: 30, color: "#0E3147" },
];
const config = {
  received: {
    label: "Received",
    color: "#298ECE",
  },
  outstanding: {
    label: "Outstanding",
    color: "#0E3147",
  },
};
const PaymentSummary = () => {
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <MoneyRecive size={24} color="#5FAEDF" />
            <CardTitle className="text-lg text-black font-bold tracking-[0%]">Payment Summary</CardTitle>
          </div>
          <div className="flex gap-4 w-fit items-center">
            <RecordCircle size={16} color="#eb6449" />
            <span>This academic session</span>
          </div>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="flex flex-row items-end justify-between">
        <div className="">
          <Donut chartConfig={config} data={data} centeredText="#120, 000" centeredLabel="Estimated Income" />
        </div>
        <Link href="/admin/dashboard" className="rounded-full size-8 bg-primary-blue-100 flex items-center justify-center">
          <ArrowRight size={16} color="#107FEF" />
        </Link>
      </CardContent>
    </Card>
  );
};

export default PaymentSummary;
