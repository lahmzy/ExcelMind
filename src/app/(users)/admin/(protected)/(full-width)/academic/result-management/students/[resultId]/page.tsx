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
import { InfoCircle } from "iconsax-react";
import { Note } from "iconsax-react";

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



  const {data,loading} = useAdminGetStudentResultDetail({resultId:params?.resultId})



  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader title="Student Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <StudentProfile status={data?.summary?.status || "APPROVED"} totalSubjects={data?.summary?.totalSubjects||0} overallScore={data?.summary?.overallScore || 0} totalStudents={data?.summary?.totalStudents || 0} fullName={data?.student?.fullName || "Adam Johnson"} avatarUrl={data?.student?.avatarUrl || ""} grade={data?.summary?.grade || "A"} position={data?.summary.position} classLevel={data?.student?.classLevel || ""} />
        <SubjectPerformance subjectPerformance={data?.performanceChart} isLoading={loading} />
      </div>
      {data?. summary?.status === "AWAITING_FEEDBACK" && (
              <div className="flex flex-col gap-8 rounded-[10px] bg-[#D4F4F7] p-4">
                <div className="flex gap-2">
                  <InfoCircle size={16} color="#E51A1A" className="mt-1" />
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-base text-em-black">Result disapproved</p>
                    <span className="inline-block">{data?.adminRemark?.remark || ""}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Note size={16} color="#24B7C9" className="mt-1" />
                  <div className="flex flex-col gap-1">
                    <p className="font-bold text-base text-em-black">Feedback</p>
                    <span className="inline-block">Awaiting feedback</span>
                  </div>
                </div>
              </div>
            )}
      <div>
        <StudentResult classLevelId={data?.student?.classLevelId || ""} classDisplayName={data?.student?.classLevel || ""} isLoading={loading} resultId={params?.resultId || ""} studentId={data?.student?.id || ""} subjectResult={data?.subjects || []} attendanceStats={data?.attendance} cumulativeResult={data?.stats} resultSummary={data?.summary} />
      </div>
      <div className="">
       <AdminStudentDetailResultLeaderboard entries={data?.leaderboard||entries} studentId={data?.student?.id || "" } />
      </div>
    </section>
  );
};

export default Student;
