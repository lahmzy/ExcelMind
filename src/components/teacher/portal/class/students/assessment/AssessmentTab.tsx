"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React,{useState} from "react";
import { assignmentStatus, sujects } from "../../classData";
import SubjectCard from "../SubjectCard";
import AssessmentGuageCard from "./AssessmentGuageCard";
import AssessmentPie from "./AssessmentPie";
import AssignmentTab from "./assignment/AssignmentTab";

const tabs = [
  { id: "assignments", label: "Assignments (12)", component: <AssignmentTab /> },
  { id: "tests", label: "Tests (10)", component: <div>Tests</div> },
  { id: "quizzes", label: "Quizzes (05)", component: <div>Quizzes</div> },
  { id: "exam", label: "Exam", component: <div>Exam</div> },
];

const AssessmentTab = () => {

  const [currentSubject, setCurrentSubject] = useState("F/Mathematics")

  const handleSubjectChange = (item:string) => {
    setCurrentSubject(item)
  }

  return (
    <div>
      <header className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <AssessmentPie />
          <div className="overview-shadow grow background-white border w-full rounded-[10px] flex gap-2 flex-wrap px-4 py-3">
            {assignmentStatus.map((item, index) => (
              <AssessmentGuageCard key={index} {...item} />
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {sujects.map((item, index) => (
            <SubjectCard subjectName={item} key={index} currentSubject={currentSubject} handleSubjectChange={handleSubjectChange} />
          ))}
        </div>
      </header>

      <main className="bg-background overview-shadow rounded-lg border border-grey-300 mt-4">
        <Tabs className="w-full rounded-lg" defaultValue="assignments">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-grey-200 rounded-t-lg rounded-none h-auto px-4">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-em-black data-[state=active]:shadow-none pb-3 my-0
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
      </main>
    </div>
  );
};

export default AssessmentTab;
