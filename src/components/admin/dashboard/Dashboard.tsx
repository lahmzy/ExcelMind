"use client";

import { useOrganizationSetup } from "@/hooks/graphql/queries/admin/useOrganizationSetup";
import useSchoolSetupStore from "@/store/school-setup-store";
import React from "react";
import MainDashboard from "./MainDashboard";
import OnboardingCards from "./OnboardingCards";

const Dashboard = () => {
  const { isStudentComplete, isTeacherComplete } = useSchoolSetupStore();
  const { data, isLoading, refetch } = useOrganizationSetup();

  if (data?.setupCompletion === 100 && isTeacherComplete && isStudentComplete) {
    return <MainDashboard />;
  }

  return (
    <div className="space-y-5">
      <div className="bg-[#FBE4BB] py-5 p-2 lg:p-5 text-center text-sm lg:text-lg font-medium rounded-md">
        To gain access to our amazing features, <strong>complete tasks 1, and then 2 and 3.</strong> It won&apos;t take time!
      </div>
      <OnboardingCards />
    </div>
  );
};

export default Dashboard;
