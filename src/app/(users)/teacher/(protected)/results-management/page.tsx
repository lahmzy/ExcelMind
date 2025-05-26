"use client";

import { resultsData } from "@/components/teacher/portal/result-management/data";
import ResultsTabTable from "@/components/teacher/portal/result-management/ResultsTabTable";
import ResultsTabTop from "@/components/teacher/portal/result-management/ResultsTabTop";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import useTeacherGetClassLevelResult from "@/hooks/graphql/queries/teacher/useTeacherGetClassLevelResult";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import useTermSession from "@/store/attendance-store";
import { useEffect,useState } from "react";

const Page = () => {
  const { classesWithArms } = useTeacherClassWithArms();
  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();

  
 

   const { data: studentPositionList,loading } = useTeacherGetClassLevelResult({
    classLevelId: classesWithArms[0]?.armId || "",
    termId: term.termId,
    paginationArgs: { page: 1, pageSize: 10 },
  });

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm)
      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }

<<<<<<< HEAD
    console.log(classesWithArms[0]?.armId,term.termId)
=======
    
>>>>>>> 4c1bb85 (worked on created Assignment update, can now choose students ids)
  }, [schoolTerm, setTerm]);

 



 const [searchTerm,setSearchTerm] = useState<string>("")  

  return (
    <section className="flex flex-col gap-[45px]">
      <header className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-em-black">Result Management - {classesWithArms[0]?.armTitle || ""}</h1>
      </header>

      <main className="pb-12 bg-background rounded-lg px-4">
        <div>
          <ResultsTabTop searchTerm={searchTerm} setSearchTerm={setSearchTerm} data={studentPositionList?.items || []} />
          <ResultsTabTable isLoading={loading} data={studentPositionList?.items || []} />
        </div>
      </main>
    </section>
  );
};

export default Page;
