import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import AssignmentInner from "./AssignmentInner";
import DraftInner from "./DraftInner";
import Submission from "./Submission";

const Assignment = ({
  viewSubmissions,
  setViewSubmissions,
}: {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const tabs = [
    {
      id: "assignments",
      label: "Assignments",
      component: <AssignmentInner viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />,
    },
    { id: "drafts", label: "Drafts", component: <DraftInner /> },
  ];
  return (
    <main className={`pb-12 bg-background rounded-lg px-1 ${viewSubmissions ? "max-w-[1000px]" : ""}`}>
      {!viewSubmissions && (
        <Tabs className="w-full" defaultValue="assignments">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-background rounded-t-lg rounded-none h-auto px-4">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none py-3 my-0
              rounded-none px-4 data-[state=active]:text-em-black
              data-[state=active]:bg-transparent hover:text-blue-600 font-meidum text-grey-400 text-xs rounded-t-lg transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="px-4">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      )}

      {viewSubmissions && <Submission viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />}
    </main>
  );
};

export default Assignment;
