import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React from "react";
import AchievementsTab from "./achivements/AchievementsTab";
import OverViewTab from "./overview/OverViewTab";
import SponsorTab from "./SponsorTab";
import StudentDetailHeader from "./StudentDetailHeader";
import AssessmentTab from "./assessment/AssessmentTab";

const tabs = [
  { id: "overview", label: "Overview", component: <OverViewTab /> },
  { id: "sponsor", label: "Sponsor", component: <SponsorTab /> },
  { id: "achievements", label: "Achievements", component: <AchievementsTab /> },
  { id: "assessments", label: "Assessments", component: <AssessmentTab /> },
  { id: "attendance", label: "Attendance", component: <div>Attendance</div> },
  { id: "payments", label: "Payments", component: <div>Payments</div> },
];

const StudentProfileDetail = () => {
  return (
    <div className="py-8 px-6 flex flex-col gap-6 overflow-y-scroll default-scroll">
      <StudentDetailHeader />
      <main>
        <Tabs className="w-full" defaultValue="overview">
          <TabsList className="border-b w-full  flex justify-start gap-1 bg-background rounded-t-lg rounded-none h-auto px-0">
            {tabs.map((tab, index) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-0 data-[state=active]:border-em-black data-[state=active]:shadow-none py-3 my-0
                                rounded-none  data-[state=active]:text-primary-blue-300
                                data-[state=active]:bg-transparent hover:text-blue-600 font-meidium text-grey-500 border-b-0 text-xs px-[2px] rounded-t-lg transition-colors"
              >
                <Button variant="ghost" className="px-2 bg-grey-100 text-sm  rounded-sm h-[35px]">
                  {tab.label}
                </Button>
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="">
              <div className="mt-6">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
};

export default StudentProfileDetail;
