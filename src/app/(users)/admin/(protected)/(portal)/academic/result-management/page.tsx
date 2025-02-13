import ClassResult from "@/components/admin/academic/result-management/ClassResult";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";

const tabs = [
  { id: "class-results", label: "Class Results", component: <ClassResult /> },
  { id: "student-results", label: "Students Payment", component: <ClassResult /> },
];
const page = () => {
  return (
    <section className=" space-y-6">
      <div className="flex gap-4 flex-wrap items-center justify-between pl-12 pr-14">
        <div className="space-y-2 py-6">
          <h1 className="text-2xl font-semibold">Results Management</h1>
          <p className="text-gray-600">View and manage student results</p>
        </div>
      </div>
      <Tabs defaultValue="class-results" className="w-full">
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
          <TabsContent key={tab.id} value={tab.id} className="">
            <div className="">{tab.component}</div>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
};

export default page;
