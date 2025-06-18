import AddUsers from "@/components/admin/hr-administration/staff-records/AddStaff";
import ArciveRecordsTable from "@/components/admin/hr-administration/staff-records/ArchiveRecordsTable";
import DepartmentSummary from "@/components/admin/hr-administration/staff-records/DepartmentSummary";
import PendingRecordsTable from "@/components/admin/hr-administration/staff-records/PendingRecordsTable";
import PendingStaffContent from "@/components/admin/hr-administration/staff-records/PendingStaffContent";
import StaffBreakdownChart from "@/components/admin/hr-administration/staff-records/StaffBreakdownChart";
import StaffRecordsContent from "@/components/admin/hr-administration/staff-records/StaffRecordsContent";
import StaffRecordsTable from "@/components/admin/hr-administration/staff-records/StaffRecordsTable";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Information } from "iconsax-react";
import { AlertCircle, ArrowRight, UserPlus, Users } from "lucide-react";
import React from "react";

const StaffRecordsPage = () => {
  const tabs = [
    // { id: "time-table", label: "Time Table", component: <TimeTable />},
    { id: "staff-record", label: "Staff Record", component: <StaffRecordsContent /> },
    { id: "pending-staff-record", label: "Pending Staff Record", component: <PendingStaffContent /> },
    { id: "archived-staff-record", label: "Archived Staff Record", component: <ArciveRecordsTable /> },
  ];
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Staff Records</h1>
        <p className="text-gray-600">View and manage staff records</p>
      </div>

      <Tabs className="w-full" defaultValue="staff-record">
        <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
          {tabs.map((tab) => (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                             rounded-none px-4 data-[state=active]:text-em-black
                             data-[state=active]:bg-transparent hover:text-blue-600 font-semibold text-grey-400 text-sm transition-colors"
            >
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} className=" p-6">
            <div className="">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default StaffRecordsPage;
