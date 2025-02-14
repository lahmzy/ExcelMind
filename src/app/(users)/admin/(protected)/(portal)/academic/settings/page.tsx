"use client";

import BankAccount from "@/components/admin/academic/settings/BankAccount";
import ClassStructure from "@/components/admin/academic/settings/ClassStructure";
import DomainConfig from "@/components/admin/academic/settings/DomainConfig";
import Fees from "@/components/admin/academic/settings/Fees";
import Grading from "@/components/admin/academic/settings/Grading";
import SchoolProfile from "@/components/admin/academic/settings/school-profile/SchoolProfile";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

const SettingsPage = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<string>("school-profile");

  const tabs = [
    { id: "school-profile", label: "School Profile", component: <SchoolProfile /> },
    { id: "class-structure", label: "Class Structure", component: <ClassStructure /> },
    { id: "assessments", label: "Assessments & Grading", component: <Grading /> },
    { id: "fees", label: "Fees", component: <Fees /> },
    { id: "bank-account", label: "Bank account", component: <BankAccount /> },
    { id: "domain", label: "Domain Configuration", component: <DomainConfig /> },
  ];

  // Initialize tab from URL on component mount
  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl && tabs.some((tab) => tab.id === tabFromUrl)) {
      setActiveTab(tabFromUrl);
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  // Update URL when tab changes
  const handleTabChange = (value: string) => {
    setActiveTab(value);
    const newUrl = new URL(window.location.href);
    newUrl.searchParams.set("tab", value);
    router.push(newUrl.pathname + newUrl.search);
  };

  return (
    <section className="space-y-6">
      {/* <div className="space-y-2 p-6">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-gray-600">
          Customize your school&apos;s structure, fees, and assessments to match your academic model.
        </p>
      </div> */}

      <section className="space-y-6">
        <div className="space-y-2 p-6">
          <h1 className="text-2xl font-semibold">Settings</h1>
          <p className="text-gray-600">
            Customize your school&apos;s structure, fees, and assessments to match your academic model.
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-blue-600 data-[state=active]:shadow-none py-3 my-0
                        data-[state=active]:text-blue-600 rounded-none px-4  
                        data-[state=active]:bg-transparent hover:text-blue-600 transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-6 p-6">
              <div className="space-y-4">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </section>
    </section>
  );
};

export default SettingsPage;
