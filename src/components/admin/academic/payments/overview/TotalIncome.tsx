import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { moneyFormatter } from "@/lib/utils";
import { RefreshCcw } from "lucide-react";
import Image from "next/image";
import React from "react";

const TotalIncome = () => {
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
        <h2 className="font-bold text-[32px] text-black mb-[45px]">{moneyFormatter(512679000)}</h2>
        <div className="flex items-center gap-3">
          <span className="font-medium text-sm text-grey-500">Last updated 1m ago</span>
          <Button className="size-[30px] p-0 rounded-full bg-primary-blue-100">
            <RefreshCcw color="#107FEF" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TotalIncome;
