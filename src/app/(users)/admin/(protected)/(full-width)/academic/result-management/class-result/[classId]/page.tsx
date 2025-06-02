"use client";

import ClassPerformance from "@/components/admin/academic/result-management/ClassPerformance";
import ClassProfile from "@/components/admin/academic/result-management/ClassProfile";
import ClassStudentsResult from "@/components/admin/academic/result-management/ClassStudentsResult";
import ResultHeader from "@/components/admin/academic/result-management/ResultHeader";
import AdminClassLeaderboard from "@/components/admin/academic/result-management/teacher/AdminClassLeaderBoard";
import {
  mockPerformanceSummary,
  mockStudentClassResult,
} from "@/components/admin/academic/result-management/teacher/teacherData";
import useAdminGetClassResultDetail from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { InfoCircle, Note } from "iconsax-react";
import { useParams } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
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

  const params = useParams<{ classId: string }>();

  console.log(params?.classId);

  const { data, loading } = useAdminGetClassResultDetail({ classLevelId: params?.classId, termId: term?.termId || "" });

  const mockClassInfo = {
    name: "",
    resultCompletionPercentage: 78,
    status: "" ,
    teacher: { id: "1", fullName: "", avatarUrl: "" },
    totalStudents: 20,
  };

  return (
    <section className="max-w-[90%] mx-auto space-y-8">
      <div className="">
        <ResultHeader title="Class Result" />
      </div>
      <div className="grid grid-cols-2 gap-6">
        <ClassProfile classInfo={data?.classInfo} isLoading={loading} />
        <ClassPerformance isLoading={loading} classPerformanceSummary={data?.performanceSummary ?? mockPerformanceSummary} />
      </div>
      {data?.classInfo?.status === "AWAITING_FEEDBACK" && (
        <div className="flex flex-col gap-8 rounded-[10px] bg-[#D4F4F7] p-4">
          <div className="flex gap-2">
            <InfoCircle size={16} color="#E51A1A" className="mt-1" />
            <div className="flex flex-col gap-1">
              <p className="font-bold text-base text-em-black">Result disapproved</p>
              <span className="inline-block">Ahmad doesn&#39;t have C.A results for Maths</span>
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
        <ClassStudentsResult
          classDisplayName={data?.classInfo?.name || ""}
          classLevelId={params.classId || ""}
          studentClassResult={data?.studentsResults || []}
          isLoading={loading}
        />
      </div>
      <div className="">
        <AdminClassLeaderboard isLoading={loading} classLeaderBoard={data?.classLeaderboard || []} studentId="" />
      </div>
    </section>
  );
};

export default Page;
