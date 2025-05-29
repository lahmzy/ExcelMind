"use client"

import ClassResult from "@/components/admin/academic/result-management/ClassResult";
import StudentResults from "@/components/admin/academic/result-management/student/StudentResults";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import React,{useEffect} from "react";
import useTermSession from "@/store/attendance-store";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";

const Page = () => {

  const { setTerm,term} = useTermSession();

  const { terms:schoolTerm } = useTerms();

  useEffect(() => {
       if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm)
      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }
     }, [schoolTerm, setTerm]);

  
const tabs = [
  { id: "class-results", label: "Class Results", component: <ClassResult termId={term?.termId || ""} /> },
  { id: "student-results", label: "Students Results", component: <StudentResults /> },
];

  return (
    <section className=" space-y-6">
      <div className="flex gap-4 justify-between items-center pl-12 pr-14">
        <div className="space-y-2 py-6">
          <h1 className="text-2xl font-semibold">Results Management</h1>
          <p className="text-gray-600">View and manage student results</p>
        </div>
        <div className="w-fit">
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

export default Page;
