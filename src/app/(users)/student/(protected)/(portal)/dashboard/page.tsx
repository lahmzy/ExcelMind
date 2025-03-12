import Achievements from "@/components/student/portal/dashboard/Achievements";
import ActiveTime from "@/components/student/portal/dashboard/ActiveTime";
import Assignment from "@/components/student/portal/dashboard/Assignment";
import DashboardNotifications from "@/components/student/portal/dashboard/DashboardNotifications";
import Events from "@/components/student/portal/dashboard/Events";
import LeaderBoardPositions from "@/components/student/portal/dashboard/LeaderBoardPositions";
import Overview from "@/components/student/portal/dashboard/Overview";
import QuickActions from "@/components/student/portal/dashboard/QuickActions";
import StudentLeaderBoard from "@/components/student/portal/dashboard/StudentLeaderBoard";
import TodaysClass from "@/components/student/portal/dashboard/TodaysClass";
import WelcomeBanner from "@/components/student/portal/dashboard/WelcomeBanner";
import React from "react";

const page = () => {
  return (
    <div className=" w-full">
      <DashboardNotifications />
      <div className="flex gap-4">
        <main className="space-y-[25px] basis-[70%] flex-1 overflow-x-hidden">
          <WelcomeBanner />
          <Overview />
          <Assignment />
          <QuickActions />
          <TodaysClass />
          <Events />
        </main>
        <aside className="max-w-[366px] space-y-6 basis-[30%]">
          <StudentLeaderBoard />
          <LeaderBoardPositions />
          <ActiveTime />
          <Achievements />
        </aside>
      </div>
    </div>
  );
};

export default page;
