"use client";

import StepHeader from "@/components/admin/dashboard/school-setup/StepHeader";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Global, RecordCircle, Warning2 } from "iconsax-react";
import { Circle } from "lucide-react";
import React, { useState } from "react";
import CustomDomainSetup from "./CustomDomainSetup";

const DomainConfiguration = () => {
  const loading = false;
  const [tabs, setTabs] = useState(1);
  return (
    <div className="w-full space-y-16">
      <StepHeader
        name="Change Domain Configuration"
        formId="domainCongfigurationForm"
        submitText="Save changes"
        customLink="/admin/academic/settings?tab=domain"
        loading={loading}
      />

      <Card className="mx-auto lg:w-full max-w-[633px] rounded-[20px] border border-grey-200">
        <CardContent className="p-8 space-y-4">
          <div className="">
            {/* Tabs */}
            <div className="flex justify-between gap-4">
              <div
                className={cn(
                  "p-3 items-center border rounded-[10px] flex cursor-pointer justify-between gap-8 flex-1",
                  tabs === 1 && "border-primary-blue-200",
                )}
                onClick={() => setTabs(1)}
              >
                <div className="flex items-center gap-3 ">
                  <div className="size-8 rounded-[5px] flex justify-center items-center bg-primary-light-blue-100">
                    <Global size={16} color="#298ECE" />
                  </div>
                  <p className="font-medium text-center text-black ">ExcelMind’s Domain</p>
                </div>
                {tabs === 1 ? <RecordCircle size={18} color="#107FEF" /> : <Circle size={18} color="#CDDBEA" />}
              </div>
              <div
                className={cn(
                  "p-3 items-center border rounded-[10px] flex cursor-pointer justify-between gap-8 flex-1",
                  tabs === 2 && "border-primary-blue-200",
                )}
                onClick={() => setTabs(2)}
              >
                <div className="flex items-center gap-3 ">
                  <div className="size-8 rounded-[5px] flex justify-center items-center bg-accent-orange-100">
                    <Global size={16} color="#EB6449" />
                  </div>
                  <p className="font-medium text-center text-black ">ExcelMind’s Domain</p>
                </div>
                {tabs === 2 ? <RecordCircle size={18} color="#107FEF" /> : <Circle size={18} color="#CDDBEA" />}
              </div>
            </div>

            {/* Content */}
          </div>
          <div className="">
            {tabs === 1 ? (
              <div>
                <div className="p-4 mb-2 rounded-[10px] bg-grey-100">
                  <p className="font-medium text-base text-grey-500 mb-2">Your Domain</p>
                  <p className="font-bold text-base text-black">www.edulyncollege.excelmind.com</p>
                </div>
                <div className="px-4 py-2 rounded-[10px] bg-grey-100 flex gap-3 items-start">
                  <Warning2 size={18} color="#298ECE" />
                  <p className="font-medium text-sm text-black">This is your default school URL hosted by ExcelMind.</p>
                </div>
              </div>
            ) : (
              <div>
                <CustomDomainSetup />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
export default DomainConfiguration;
