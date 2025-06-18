import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Information } from "iconsax-react";
import { ArrowRight, ExternalLink, Users } from "lucide-react";
import React from "react";
import DepartmentSummary from "./DepartmentSummary";
import StaffBreakdownChart from "./StaffBreakdownChart";
import StaffRecordsTable from "./StaffRecordsTable";
import AddStaff from "./AddStaff";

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

        <div className="flex items-center gap-3 justify-between w-full">
          <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-gray-600 text-sm font-semibold">Total Staffs</span>
              </div>
              <hr />
              <div className="text-[24px] font-bold text-gray-900">40</div>
            </CardContent>
          </Card>
          <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-gray-600 text-sm font-semibold">Total Academic Staff</span>
              </div>
              <hr />
              <div className="text-[24px] font-bold text-gray-900">40</div>
            </CardContent>
          </Card>
          <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
            <CardContent className="p-6 space-y-3">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
                  <Users className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-gray-600 text-sm font-semibold">Total Non-Academic Staffs</span>
              </div>
              <hr />
              <div className="text-[24px] font-bold text-gray-900">40</div>
            </CardContent>
          </Card>
        </div>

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
