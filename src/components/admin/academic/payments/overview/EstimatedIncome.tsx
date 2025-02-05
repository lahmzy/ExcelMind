import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { moneyFormatter } from "@/lib/utils";
import Image from "next/image";
import React from "react";

const EstimatedIncome = () => {
  return (
    <Card className="border border-grey-100 shadow-[#DBE5F066] shadow-lg rounded-[10px]">
      <CardHeader>
        <div className="flex gap-3 items-center mb-[15px]">
          <Image src="/icons/moneys.svg" alt="money" width={24} height={24} />
          <span className="font-bold text-black text-base">Total Income</span>
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-3">
          <div className="p-3 rounded-[5px] bg-grey-100 flex-1">
            <div className="p-2 size-8 rounded-[5px] bg-primary-light-blue-100 flex items-center justify-center">
              <Image src="/icons/lock.svg" alt="padlock" width={16} height={16} className="size-4" />
            </div>
            <p className="mt-3 text-sm mb-2 text-grey-500">Mandatory Fees</p>
            <p className="font-bold text-lg text-black">{moneyFormatter(359126000)}</p>
          </div>
          <div className="p-3 rounded-[5px] bg-grey-100 flex-1">
            <div className="p-2 size-8 rounded-[5px] bg-primary-light-blue-100 flex items-center justify-center">
              <Image src="/icons/lock-slash.svg" alt="unlock" width={16} height={16} className="size-4" />
            </div>
            <p className="mt-3 text-sm mb-2 text-grey-500">Optional Fees</p>
            <p className="font-bold text-lg text-black">{moneyFormatter(359126000)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default EstimatedIncome;
