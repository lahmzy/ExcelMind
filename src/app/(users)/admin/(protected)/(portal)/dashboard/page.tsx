import Banner from "@/components/admin/dashboard/Banner";
import MainDashboard from "@/components/admin/dashboard/MainDashboard";
import OnboardingCards from "@/components/admin/dashboard/OnboardingCards";
import React from "react";

const page = () => {
  return (
    <section className="admin_container space-y-6 lg:space-y-8">
      <Banner />

      <div className="space-y-5">
        <div className="bg-[#FBE4BB] py-5 p-2 lg:p-5 text-center text-sm lg:text-lg font-medium rounded-md">
          To gain access to our amazing features, <strong>complete tasks 1, and then 2 and 3.</strong> It won&apos;t take time!
        </div>
        <MainDashboard />

        {/* <OnboardingCards /> */}
      </div>
    </section>
  );
};

export default page;
