import Banner from "@/components/admin/dashboard/Banner";
import Dashboard from "@/components/admin/dashboard/Dashboard";
import MainDashboard from "@/components/admin/dashboard/MainDashboard";
import OnboardingCards from "@/components/admin/dashboard/OnboardingCards";
import React from "react";

const page = () => {
  return (
    <section className="admin_container space-y-6 lg:space-y-8">
      <Banner />

      <div className="space-y-5">
        <Dashboard />
      </div>
    </section>
  );
};

export default page;
