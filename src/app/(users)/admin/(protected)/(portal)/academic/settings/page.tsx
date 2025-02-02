"use client";

import SchoolProfile from "@/components/admin/academic/settings/SchoolProfile";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import React from "react";

const SettingsPage = () => {
  const tabs = [
    { id: "school-profile", label: "School Profile", component: <SchoolProfile /> },
    { id: "class-structure", label: "Class Structure", component: <div>Class Structure Content</div> },
    { id: "assessments", label: "Assessments & Grading", component: <div>Assessments Content</div> },
    { id: "fees", label: "Fees", component: <div>Fees Content</div> },
    { id: "bank-account", label: "Bank account", component: <div>Bank Account Content</div> },
    { id: "domain", label: "Domain Configuration", component: <div>Domain Configuration Content</div> },
  ];

  return (
    <section className=" space-y-6">
      <div className="space-y-2 p-6">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-gray-600">
          Customize your school&apos;s structure, fees, and assessments to match your academic model.
        </p>
      </div>

      <Tabs defaultValue="school-profile" className="w-full">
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
            <div className="space-y-4 ">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default SettingsPage;
