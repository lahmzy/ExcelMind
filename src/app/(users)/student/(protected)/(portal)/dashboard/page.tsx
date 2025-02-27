import Assignment from "@/components/student/portal/dashboard/Assignment";
import Overview from "@/components/student/portal/dashboard/Overview";
import QuickActions from "@/components/student/portal/dashboard/QuickActions";
import TodaysClass from "@/components/student/portal/dashboard/TodaysClass";
import WelcomeBanner from "@/components/student/portal/dashboard/WelcomeBanner";
import React from "react";

const page = () => {
  return (
    <div className="flex gap-4 w-full">
      <main className="space-y-[25px] flex-1 overflow-x-hidden">
        <WelcomeBanner />
        <Overview />
        <Assignment />
        <QuickActions />
        <TodaysClass />
      </main>
      <aside className="w-[366px]">hello</aside>
    </div>
  );
};

export default page;
