"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { People } from "iconsax-react";
import React from "react";
import Announcements from "./MainDashboard/Announcement";
import Attendance from "./MainDashboard/Attendance";
import Events from "./MainDashboard/Events";
import Leaderboard from "./MainDashboard/Leaderboard";
import Notifications from "./MainDashboard/Notifications";
import PaymentSummary from "./MainDashboard/PaymentSummary";
import PayrollSummary from "./MainDashboard/PayrollSummary";
import UserStats from "./MainDashboard/UserStats";

const MainDashboard = () => {
  const { academicYear, isLoading } = useCurrentAcademicSession();
  const {} = useTerms();
  return (
    <div className="pt-6">
      <div className="flex justify-between items-center gap-3 mb-6 ">
        <div className=" rounded-[100px] border border-grey-100 flex items-center gap-2 bg-white shadow-sm shadow-[#DBE5F0]">
          <p className="text-sm py-[9.5px] pl-3 text-[#000]">Current academic session:</p>
          <Badge className="rounded-[100px] py-[9.5px] px-[14.5px] bg-accent-orange-100 text-[#000] flex items-center justify-center gap-2 font-medium">
            {`${academicYear?.sessionYear?.slice(0, 4)}/ ${academicYear?.sessionYear?.slice(4)}` || ""}{" "}
            <span className="block size-[3px] rounded-full bg-accent-orange-200"></span>Term 1
          </Badge>
        </div>
        <Button className="bg-custom-blue h-auto shadow-sm py-[15px] px-4 rounded-[5px] shadow-[#DBE5F0]">
          <People color="#FFF" size={20} />
          Add a new user
        </Button>
      </div>
      <div className="mb-[47px]">
        <UserStats />
      </div>
      <section className="flex flex-col xl:flex-row gap-[21px]">
        <main className="flex-1 space-y-6">
          <Leaderboard />
          <PaymentSummary />
          <Attendance />
        </main>
        <aside className="lg:max-w-[457px] w-full xl:w-auto space-y-6 ">
          <Events />
          <Announcements />
          <Notifications />
          <PayrollSummary />
        </aside>
      </section>
    </div>
  );
};

export default MainDashboard;
