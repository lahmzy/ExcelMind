"use client";

import { Card, CardContent } from "@/components/ui/card";
import { useStaffStats } from "@/hooks/graphql/queries/admin/hr-administration/staff-records/useStaffStats";
import { CalendarAdd, Moneys } from "iconsax-react";

const StaffStats = () => {
  const { data, isLoading } = useStaffStats();

  console.log({ data });
  return (
    <div className="flex items-center gap-3 justify-between w-full">
      <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <CalendarAdd className="w-5 h-5 text-blue-400" size={20} color="#298ECE" />
            </div>
            <span className="text-gray-600 text-sm font-semibold">Total Staffs</span>
          </div>
          <hr />
          <div className="text-[24px] font-bold text-gray-900">{data?.breakdown?.totalStaff || 0}</div>
        </CardContent>
      </Card>
      <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <Moneys className="w-5 h-5 text-blue-400" size={20} color="#298ECE" />
            </div>
            <span className="text-gray-600 text-sm font-semibold">Total Academic Staff</span>
          </div>
          <hr />
          <div className="text-[24px] font-bold text-gray-900">{data?.breakdown?.totalAcademicStaff || 0}</div>
        </CardContent>
      </Card>
      <Card className="max-w-[350px] w-full bg-white border-0 shadow-[0_4px_20px_rgba(59,130,246,0.15)] hover:shadow-[0_6px_25px_rgba(59,130,246,0.2)] transition-shadow duration-300">
        <CardContent className="p-6 space-y-3">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
              <CalendarAdd className="w-5 h-5 text-blue-400" size={20} color="#298ECE" />
            </div>
            <span className="text-gray-600 text-sm font-semibold">Total Non-Academic Staffs</span>
          </div>
          <hr />
          <div className="text-[24px] font-bold text-gray-900">{data?.breakdown?.totalNonAcademicStaff || 0}</div>
        </CardContent>
      </Card>
    </div>
  );
};
export default StaffStats;
