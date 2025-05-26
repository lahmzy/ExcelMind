"use client";

import ClassLeaderboard from "@/components/admin/academic/result-management/ClassLeaderboard";
import ClassPerformance from "@/components/admin/academic/result-management/ClassPerformance";
import ClassProfile from "@/components/admin/academic/result-management/ClassProfile";
import ClassStudentsResult from "@/components/admin/academic/result-management/ClassStudentsResult";
import ResultHeader from "@/components/admin/academic/result-management/ResultHeader";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useTermSession from "@/store/attendance-store";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useEffect } from "react";
import useAdminGetClassResultDetail from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { ClassPerformanceSummary } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";

const Page = () => {

  const { setTerm, term } = useTermSession();
  const { terms: schoolTerm } = useTerms();

  useEffect(() => {
        if (schoolTerm && schoolTerm.length > 0) {
       const currentTerm = schoolTerm.find((term) => term.isActive);
 
       if (currentTerm) {
         setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
       }
     }
      }, [schoolTerm, setTerm]);
 

  const {data,loading} = useAdminGetClassResultDetail({classLevelId:"1", termId: term?.termId || ""});

  const mockClassInfo = {
     name: "JSS 2 - GOLD",
     resultCompletionPercentage: 78,
     status: "APPROVED" as const,
     teacher: {id: "1", fullName: "Jacob Jones", avatarUrl: ""},
     totalStudents: 20
    }

  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader  title="Class Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <ClassProfile classInfo={data?.classInfo || mockClassInfo} />
        <ClassPerformance classPermanceSummary={data?.performanceSummary}  />
      </div>
      <div>
        <ClassStudentsResult />
      </div>
      <div className="">
        <ClassLeaderboard classLeaderBoard={[]} studentId=""  />
      </div>
    </section>
  );
};

export default Page;
