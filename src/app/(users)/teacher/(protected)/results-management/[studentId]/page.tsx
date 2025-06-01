"use client";
import ClassLeaderboard from "@/components/admin/academic/result-management/ClassLeaderboard";
import BasicInfo from "@/components/admin/academic/result-management/teacher/BasicInfo";
import Remarks from "@/components/admin/academic/result-management/teacher/Remarks";
import StudentAttributes from "@/components/admin/academic/result-management/teacher/StudentAttributes";
import StudentProfile from "@/components/admin/academic/result-management/teacher/StudentProfile";
import StudentResults from "@/components/admin/academic/result-management/teacher/StudentResults";
import StudentResultStats from "@/components/admin/academic/result-management/teacher/StudentResultStats";
import SubjectPerformance from "@/components/admin/academic/result-management/teacher/SubjectPerformance";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import useTermSession from "@/store/attendance-store";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect } from "react";
import useTeacherGetStudentResult from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import useTeacherClassWithArms from "@/hooks/graphql/queries/teacher/useTeacherClassWithArms";
import { mockAssessmentResultStats, mockAssessmentResultSummary, mockGradeArray, } from "@/components/admin/academic/result-management/teacher/teacherData";
import { generateStudentResultPDF } from "@/components/admin/academic/result-management/teacher/teacherData";
import { toast } from "sonner";
import { useRef } from "react";
import { getNextTermStartDate } from "@/lib/utils";
import { useParams } from "next/navigation";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const Page = () => {
  const generateBreadcrumbs = (pathname: string, studentName?: string): BreadcrumbItem[] => {
    const pathParts = pathname
      .split("/")
      .filter((part) => part)
      .filter((item) => item !== "teacher");
      
    return pathParts.map((part, index) => {
      const path = `/teacher/${pathParts.slice(0, index + 1).join("/")}`;
      // If this is the student ID part and we have a student name, use it instead
      let label = part;
      if (index === pathParts.length - 1 && studentName) {
        label = studentName;
      } else {
        label = part.charAt(0).toUpperCase() + part.slice(1);
      }
      
      return {
        label,
        path,
        isActive: index === pathParts.length - 1,
      };
    });
  };
 
  const resultContainerRef = useRef(null);
  const pathname = usePathname();
  const {classesWithArms} = useTeacherClassWithArms()

  const params = useParams<{studentId:string}>()

  const teacherClass = classesWithArms?.[0];
  

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();

  const {data: studentResult,loading} = useTeacherGetStudentResult({termId:term.termId,studentId:params?.studentId,classLevelId:teacherClass?.armId || "",options:{includeLeaderboard:true,leaderboardLimit:10}})

  console.log(term.termId,teacherClass?.armId)

  // Generate the student's full name
  const studentFullName = studentResult?.student ? 
    `${studentResult.student.firstName || ''} ${studentResult.student.lastName || ''}`.trim() : 
    "Student";
    
  // Generate breadcrumbs with the student name
  const breadcrumbs = generateBreadcrumbs(pathname, studentFullName);

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {

      const currentTerm = schoolTerm.find((term) => term.isActive);     
      if (currentTerm) {
      setTerm({ termId: currentTerm?.id, termLabel: currentTerm?.name });
      }
    }
  }, [schoolTerm, setTerm]);

 

  const handleDownloadResult = async () => {
    const studentInfo = {
      name: studentResult?.student?.lastName || "Joshua Adamson",
      studentId: studentResult?.student?.id || "ANS/2019/098",
      className: `${teacherClass?.armTitle || "JSS2"} - ${teacherClass?.armTitle || "Gold"}`,
      session: "2024/2025"
    };
    
    const success = await generateStudentResultPDF(studentInfo, term.termLabel);
    
    if (!success) {
 
      toast.error("Failed to generate PDF");
    }
  };

const present = studentResult?.attendanceSummary?.noOfTimePresent ?? 0;
const opened = studentResult?.attendanceSummary?.noOfTimeSchoolOpened ?? 0;

const attendanceRate = opened === 0 ? 0 : Math.round((present / opened) * 100);

console.log(studentResult?.student?.id)

  return (
    <section className="flex flex-col gap-[30px]">
      <header className="flex flex-col gap-1 justify-between">
        <h1 className="text-2xl font-bold text-em-black">Result Management - {classesWithArms[0]?.armTitle || ""} </h1>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {breadcrumbs.map((item) => (
              <React.Fragment key={item.path}>
                {item.isActive ? (
                  <h1 className="text-black">{item.label}</h1>
                ) : (
                  <>
                    <Link href={item.path} className="text-gray-400 hover:text-gray-600">
                      <h1>{item.label}</h1>
                    </Link>
                    <ChevronRight className="h-5 w-4 font-bold" />
                  </>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="w-fit">
              <Button onClick={handleDownloadResult} className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
                Download result
              </Button>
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
        </div>
      </header>

      <main id="student-result-container" ref={resultContainerRef} className="flex gap-6 flex-col overflow-hidden">
        <div className="grid grid-cols-3 gap-6">
          <BasicInfo studentInfo={studentResult?.student} age={studentResult?.age} dateOfBirth={studentResult?.dateOfBirth} club={studentResult?.club} gender={studentResult?.gender} house={studentResult?.house} heightWeight={studentResult?.heightWeight}  />
          <StudentProfile classPosition={studentResult?.classPosition || 0} totalStudentsInClass={studentResult?.totalStudentsInClass || 0} resultStatus={studentResult?.status || "APPROVED"} overallScore={studentResult?.overallScore || 0} grade={studentResult?.resultSummary?.grade || "B+"} attendanceRate={attendanceRate} />
          <SubjectPerformance subjectPerformance={studentResult?.performanceChart} isLoading={loading} />
        </div>

        <div className="">
          <StudentResultStats 
            assessmentResultSummary={studentResult?.resultSummary} 
            assessmentResultStats={studentResult?.resultStats} 
            attendanceSummary={studentResult?.attendanceSummary}
            overallScore={studentResult?.overallScore}
          />
        </div>
        <StudentResults isLoading={loading} assessmentSubjectResult={studentResult?.subjectResults || []} />

        <div>
          <StudentAttributes studentId={studentResult?.student?.id || ""} classLevelId={teacherClass?.armId || ""} />
          <Remarks adminRemarks={studentResult?.adminRemarks} adminSignatureUrl={studentResult?.adminSignatureUrl} teacherSignatureUrl={studentResult?.teacherSignatureUrl} teacherRemarks={studentResult?.teacherRemarks} studentId={studentResult?.student?.id || ""} classLevelId={teacherClass?.armId || ""} />
        </div>

        <div className="grow bg-background border border-grey-200 rounded-lg  pb-8">
          <h3 className="border-b bg-[#FBFCFE] border-b-grey-300 text-sm font-medium text-em-black px-4 pb-2 rounded-t-lg pt-3">
            Next term begin on
          </h3>
          <main className="px-4 py-4 flex flex-col gap-1">
            <div className="flex flex-col gap-1">
              <input
                disabled
                className="border focus:outline-none h-[30px] rounded-[5px] border-grey-300 px-2 py-[14px]"
                value={getNextTermStartDate(schoolTerm)|| ""}
              />
            </div>
          </main>
        </div>

        <ClassLeaderboard isLoading={loading} classLeaderBoard={studentResult?.classLeaderboard || []} studentId={params?.studentId} parentClass="w-full max-w-full" />
      </main>
    </section>
  );
};

export default Page;
