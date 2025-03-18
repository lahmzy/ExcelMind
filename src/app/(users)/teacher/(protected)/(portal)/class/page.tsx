import { Button } from "@/components/ui/button";
import { Add } from "iconsax-react";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StudentTab from "@/components/teacher/portal/class/StudentTab";
import SubjectTab from "@/components/teacher/portal/class/subjects/SubjectTab";
import TimeTableTab from "@/components/teacher/portal/class/timetable/TimeTableTab";


const tabs = [
    { id: "students", label: "Students", component: <StudentTab /> },
    { id: "subjects", label: "Subjects", component: <SubjectTab /> },
    { id: "time-table", label: "Time Table", component: <TimeTableTab /> },
    { id: "assignments", label: "Assignments", component: <div>Assignments</div> },
    { id: "tests", label: "Tests", component: <div>Tests</div> },
    { id: "quizzes", label: "Quizzes", component: <div>Quizzes</div> },
    { id: "exam", label: "Exam", component: <div>Exam</div> },
  ];

const page = () => {
  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black">Student</h1>
        <Button className="h-[39px] bg-[#094989] justify-end px-4 text-background text-sm font-bold flex items-center gap-2">
          <Add className="h-9 w-9" size={16} color="#ffffff" />
          <span className="inline-block">Add Students</span>
        </Button>
      </header>
      <main className="pb-12 bg-background rounded-lg px-1">
        <Tabs className="w-full" defaultValue='students'>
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
      </main>
    </section>
  );
};

export default page;
