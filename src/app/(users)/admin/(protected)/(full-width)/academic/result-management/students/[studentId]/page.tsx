"use client";

import ClassLeaderboard from "@/components/admin/academic/result-management/ClassLeaderboard";
import ResultHeader from "@/components/admin/academic/result-management/ResultHeader";
import StudentProfile from "@/components/admin/academic/result-management/student/StudentProfile";
import StudentResult from "@/components/admin/academic/result-management/student/StudentResult";
import SubjectPerformance from "@/components/admin/academic/result-management/student/SubjectPerformance";
import React from "react";


const Student = () => {

  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader title="Student Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <StudentProfile />
        <SubjectPerformance />
      </div>
      <div>
        <StudentResult />
      </div>
      <div className="">
        <ClassLeaderboard classLeaderBoard={[]} studentId=""  />
      </div>
    </section>
  );
};

export default Student;
