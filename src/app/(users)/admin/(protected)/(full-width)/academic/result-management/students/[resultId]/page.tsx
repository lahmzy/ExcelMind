"use client";

import ClassLeaderboard from "@/components/admin/academic/result-management/ClassLeaderboard";
import ResultHeader from "@/components/admin/academic/result-management/ResultHeader";
import StudentProfile from "@/components/admin/academic/result-management/student/StudentProfile";
import StudentResult from "@/components/admin/academic/result-management/student/StudentResult";
import SubjectPerformance from "@/components/admin/academic/result-management/student/SubjectPerformance";
import useAdminGetStudentResultDetail from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";
import React from "react";
import useTermSession from "@/store/attendance-store";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { useEffect } from "react";
import { useParams } from "next/navigation";
import { entries, mockStudentResultPerformanceSummary } from "@/components/admin/academic/result-management/teacher/teacherData";
import { mockSubjectResults } from "@/components/admin/academic/result-management/teacher/teacherData";
import AdminStudentDetailResultLeaderboard from "@/components/admin/academic/result-management/student/AdminStudentDetailResultLeaderBoard";

const Student = () => {

  const { setTerm, term } = useTermSession();
  const { terms: schoolTerm } = useTerms();

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      if (currentTerm) {
        setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
      }
    }
  }, [schoolTerm, setTerm]);

  const params = useParams<{ resultId: string }>();

  console.log(params?.resultId);

  const {data,loading} = useAdminGetStudentResultDetail({resultId:params?.resultId})



  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader title="Student Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <StudentProfile status={data?.summary?.status || "APPROVED"} totalSubjects={data?.summary?.totalSubjects||5} overallScore={data?.summary?.overallScore || 78} totalStudents={data?.summary?.totalStudents || 30} fullName={data?.student?.fullName || "Adam Johnson"} avatarUrl={data?.student?.avatarUrl || ""} grade={data?.summary?.grade || "A"} position={data?.summary.position} classLevel={data?.student?.classLevel || ""} />
        <SubjectPerformance subjectPerformance={data?.performanceChart || mockStudentResultPerformanceSummary} />
      </div>
      <div>
        <StudentResult classLevelId={data?.student?.classLevel || ""} studentId={data?.student?.id || ""} subjectResult={data?.subjects || mockSubjectResults} attendanceStats={data?.attendance} cumulativeResult={data?.stats} resultSummary={data?.summary} />
      </div>
      <div className="">
       <AdminStudentDetailResultLeaderboard entries={data?.leaderboard||entries} studentId={data?.student?.id || "" } />
      </div>
    </section>
  );
};

export default Student;
