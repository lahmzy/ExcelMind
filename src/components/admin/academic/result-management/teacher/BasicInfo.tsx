import { basicInfoResultMgt } from "@/components/teacher/portal/class/classData";
import BasicProfileDetailOverviewCard from "@/components/teacher/portal/class/students/BasicProfileDetailOverviewCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React from "react";

const BasicInfo = () => {
  return (
    <>
      <Card className="border border-grey-200 rounded-[10px]">
        <CardHeader>
          <CardTitle className="text-left font-bold text-base tracking-[0%] text-black mb-4">Basic Info:</CardTitle>
          <Separator />
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4 items-center">
            <Image src="/images/user.png" alt="teacher profile" width={48} height={48} className="size-12 rounded-full" />
            <div className="space-y-2">
              <p className="font-medium text-sm tracking-[0%] text-grey-500">Joshua Adamson</p>
              <p className="font-medium text-black tracking-[0%]">ANS/2019/098</p>
            </div>
          </div>
          <div className="flex flex-col gap-4">
            {basicInfoResultMgt.map((item, index) => (
              <BasicProfileDetailOverviewCard key={index} definitionTerm={item.label} definitionData={item.value} />
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BasicInfo;
