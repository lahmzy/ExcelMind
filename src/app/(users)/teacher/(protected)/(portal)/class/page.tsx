"use client";

import StudentTab from "@/components/teacher/portal/class/StudentTab";
import SubjectTab from "@/components/teacher/portal/class/subjects/SubjectTab";
import AllTimetable from "@/components/teacher/portal/class/timetable/TimeTableTab";
import MyClassAssignmentAllSubject from "@/components/teacher/portal/class/timetable/assessments/MyClassAssignmentAllSubject";
import MyClassExamAllSubject from "@/components/teacher/portal/class/timetable/assessments/MyClassExamAllSubject";
import MyClassQuizAllSubject from "@/components/teacher/portal/class/timetable/assessments/MyClassQuizAllSubject";
import MyClassTestAllSubject from "@/components/teacher/portal/class/timetable/assessments/MyClassTestAllSubject";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useClassTeacherClassesStore } from "@/store/class-teacher-classes-store";
import { Add } from "iconsax-react";
import { useQueryState } from "nuqs";
import { useEffect } from "react";
import useTermSession from "@/store/attendance-store";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";

const tabs = [
  { id: "students", label: "Students", component: <StudentTab /> },
  { id: "subjects", label: "Subjects", component: <SubjectTab /> },
  { id: "time-table", label: "Timetable", component: <AllTimetable /> },
  { id: "assignments", label: "Assignments", component: <MyClassAssignmentAllSubject /> },
  { id: "tests", label: "Tests", component: <MyClassTestAllSubject /> },
  { id: "quizzes", label: "Quizzes", component: <MyClassQuizAllSubject /> },
  { id: "exam", label: "Exam", component: <MyClassExamAllSubject /> },
];

const Page = () => {
  const { classTeacherFor } = useTeacherAssignedClass();
  const { setData, data, setCurrentClassId, currentClassId } = useClassTeacherClassesStore();

  const [activeTab, setActiveTab] = useQueryState("tab");


  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();
  

  useEffect(() => {
    if (classTeacherFor) {
      const formatted = classTeacherFor.flatMap((cls) =>
        cls.classArms.map((item) => ({
          classArmId: item.id,
          classArmName: `${cls.className} - ${item.classArmName}`,
        })),
      );
      setData(formatted);
      setCurrentClassId(formatted[0]?.classArmId || "");
    }
  }, [classTeacherFor.length]);

   useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }
  }, [schoolTerm, setTerm]);

  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black capitalize">{activeTab || ""}</h1>
        <div className="flex gap-4 items-center">
          <Select value={currentClassId || ""} onValueChange={(val) => setCurrentClassId(val)}>
            <SelectTrigger className="border-[0.5px] border-primary-blue-300 bg-transparent">
              <SelectValue placeholder="class" />
            </SelectTrigger>
            <SelectContent>
              {data?.map((item) => (
                <SelectItem key={item.classArmId} value={item.classArmId}>
                  {item.classArmName || ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="h-[39px] bg-[#094989] justify-end px-4 text-background text-sm font-bold flex items-center gap-2">
            <Add className="h-9 w-9" size={16} color="#ffffff" />
            <span className="inline-block">Add Students</span>
          </Button>
        </div>
      </header>
      <main className="pb-12 bg-background rounded-lg px-1">
        <Tabs className="w-full" defaultValue="students" value={activeTab || ""} onValueChange={(val) => setActiveTab(val)}>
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

export default Page;
