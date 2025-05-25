"use client";

import ClassLeaderboard from "@/components/admin/academic/result-management/ClassLeaderboard";
import ClassPerformance from "@/components/admin/academic/result-management/ClassPerformance";
import ClassProfile from "@/components/admin/academic/result-management/ClassProfile";
import ClassStudentsResult from "@/components/admin/academic/result-management/ClassStudentsResult";
import ResultHeader from "@/components/admin/academic/result-management/ResultHeader";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";


const Page = () => {

  
  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader title="Class Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <ClassProfile />
        <ClassPerformance />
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
