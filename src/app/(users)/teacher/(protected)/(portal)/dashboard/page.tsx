import AllStudents from "@/components/teacher/portal/dashboard/AllStudents";
import Attendances from "@/components/teacher/portal/dashboard/Attendances";
import ClassPerformance from "@/components/teacher/portal/dashboard/ClassPerformance";
import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import DashboardHeader from "@/components/teacher/portal/dashboard/DashboardHeader";
import Events from "@/components/teacher/portal/dashboard/Events";
import Messages from "@/components/teacher/portal/dashboard/Messages";
import TimeTable from "@/components/teacher/portal/dashboard/TimeTable";
import React from "react";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      <DashboardHeader />
      <div className="flex flex-col xl:flex-row items-start gap-4">
        <div className="flex-1 w-full space-y-4">
          <TimeTable />
          <div className="flex flex-wrap gap-4">
            <div className="flex-1">
              <ClassPerformance />
            </div>
            <div className="flex-1">
              <Attendances />
            </div>
          </div>
          <AllStudents />
        </div>
        <div className="space-y-4 w-full lg:w-fit">
          <div className="border ">
            <Events />
          </div>
          <DailyEvent />
          <Messages />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
