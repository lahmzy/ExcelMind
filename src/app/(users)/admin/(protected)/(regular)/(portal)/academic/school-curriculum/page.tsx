"use client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import SchoolCurriculum from "@/components/admin/academic/school-curriculum/admin-curriculum/SchoolCurriculum";
import { Teacher } from "iconsax-react";
import TeacherCurriculum from "@/components/admin/academic/school-curriculum/teacher-curriculum/TeacherCurriculum";
import LessonPlan from "@/components/admin/academic/school-curriculum/lesson-plan/LessonPlan";

const Page = () => {
  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTerms();

  const tabs = [
    // { id: "time-table", label: "Time Table", component: <TimeTable />},
    { id: "school-curriculum", label: "School Curriculum", component: <SchoolCurriculum />},
    { id: "teachers-curriculum", label: "Teachers Curriculum", component:<TeacherCurriculum /> },
     { id: "lesson-plan", label: "Lesson Plan", component: <LessonPlan /> },
  ];

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm);
      if (currentTerm) {
        setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
      }
    }
  }, [schoolTerm, setTerm]);
  return (
    <section>
      <header className="flex gap-4 flex-wrap justify-between items-center px-12 pt-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold leading-8 text-em-black">School Curriculum</h1>
          <p className="text-[#566676] text-base font-normal leading-5">Customize your school’s structure, fees, and assessments to match your academic model.</p>
        </div>

        <Select
          onValueChange={(value) => {
            const selectedTerm = schoolTerm.find((term) => term.id === value);
            if (selectedTerm) {
              setTerm({ termId: selectedTerm.id, termLabel: selectedTerm.name });
            }
          }}
          value={term.termId}
        >
          <SelectTrigger className="w-[180px] bg-grey-100 text-em-black font-medium text-xs">
            <SelectValue className="text-em-black font-medium text-xs" placeholder="Select a term" />
          </SelectTrigger>
          <SelectContent className="bg-grey-100">
            {schoolTerm?.map((item, index) => (
              <SelectItem className="text-em-black font-medium text-xs" key={index} value={item.id}>
                {item.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </header>
       <main className="mt-[31px] pb-12">
        <Tabs className="w-full" defaultValue="school-curriculum">
          <TabsList className="border-b w-full flex justify-start gap-5 bg-[#F2F5F8] rounded-none h-auto px-10">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary-blue-200 data-[state=active]:shadow-none py-3 my-0
                        rounded-none px-4 data-[state=active]:text-em-black
                        data-[state=active]:bg-transparent hover:text-blue-600 font-semibold text-grey-400 text-sm transition-colors"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className=" p-6">
              <div className="">{tab.component}</div>
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </section>
  );
};

export default Page;
