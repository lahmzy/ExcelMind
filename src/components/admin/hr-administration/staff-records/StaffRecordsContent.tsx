"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useStaffStats } from "@/hooks/graphql/queries/admin/hr-administration/staff-records/useStaffStats";
import { Information } from "iconsax-react";
import { ArrowRight, ExternalLink, Users } from "lucide-react";
import React from "react";
import AddStaff from "./AddStaff";
import DepartmentSummary from "./DepartmentSummary";
import StaffBreakdownChart from "./StaffBreakdownChart";
import StaffRecordsTable from "./StaffRecordsTable";
import StaffStats from "./StaffStats";

const StaffRecordsContent = () => {

  return (
    <div>
      <div className="space-y-10">
        <div className="flex justify-end ">
          <div className="flex items-center gap-3">
            <Button variant="outline" className="px-4 rounded-[5px] text-[#094989]">
              <ExternalLink size={20} color="#094989" /> Export Staff Record
            </Button>
            <AddStaff />
          </div>
        </div>

        {/* staff statistics */}
        <StaffStats />

        <div className="flex items-center gap-6">
          <StaffBreakdownChart />
          <DepartmentSummary />
        </div>

        <div className="w-full bg-[#FCE8E3] border border-red-200 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-start gap-3">
            <Information color="red" className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
            <div className="text-sm text-black font-normal">
              Teachers records are incomplete. Ensure all required information is provided for accurate record-keeping and system
              functionality.
            </div>
          </div>

          <button className="flex items-center gap-2 text-[#094989] hover:text-blue-700 font-medium text-sm transition-colors whitespace-nowrap ml-4">
            <span className="underline">Complete teachers record</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <StaffRecordsTable />
      </div>
    </div>
  );
};

export default StaffRecordsContent;
