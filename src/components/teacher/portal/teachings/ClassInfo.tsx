"use client";
import CustomTabs from "@/components/tabs/Tabs";
import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import Assessments from "@/components/teacher/portal/teachings/Assessments";
import Events from "@/components/teacher/portal/teachings/Events";
import Lesson from "@/components/teacher/portal/teachings/Lessons/Lesson";
import Messages from "@/components/teacher/portal/teachings/Messages";
import TeachingTimetable from "@/components/teacher/portal/teachings/timetable/TeachingTimetable";
import { Skeleton } from "@/components/ui/skeleton";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { useQueryState } from "nuqs";
import React, { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { useSearchParams } from "next/navigation";
import Grades from "./grades/Grades";
import { gradeCards } from "./grades/gradesData";
import { ChevronRight } from "lucide-react";
import { useTeacherGetSubject } from "@/hooks/graphql/queries/teacher/useTeacherGetSubject";
import useTeacherGetSubjectById from "@/hooks/graphql/queries/teacher/useTeacherGetSubjectById";
import { useAssessmentActionStore } from "@/store/teacher-assessment-store";

type BreadcrumbItem = {
  label: string;
  path: string;
  isActive?: boolean;
};

const tabHeader = [
  {
    label: "Lessons",
    value: "lessons",
  },
  {
    label: "Timetable",
    value: "timetable",
  },
  {
    label: "Assessments",
    value: "assessments",
  },
  {
    label: "Grades",
    value: "grades",
  },
];
const ClassInfo = () => {
  const params = useParams();
  const classId = params.classId as string;
  const subjectId = params.subjectId as string;
  const [activeKey, setActiveKey] = useQueryState("tab", { defaultValue: tabHeader[0].value });

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Get class name and subject data for breadcrumb
  const { classArms, isLoading, refetch: refetchClasses } = useTeacherAssignedClass();

  const {data,isLoading:isSubjectLoading} = useTeacherGetSubjectById({subjectId})
  
  // Re-fetch data when params change

  // useEffect(() => {
  //   if (subjectId) {
  //     refetchSubject({
  //       subjectId
  //     });
  //   }
  // }, [subjectId, refetchSubject]);
  
  // Debug subject data
  // useEffect(() => {
  //   if (subject) {
  //     console.log('Subject data loaded:', subject);
  //   }
  // }, [subject]);

  // Find the current class from the list of assigned classes
  const currentClass = classArms
    .flatMap((cls) =>
      cls.classArms.map((item) => ({
        className: `${cls.className} - ${item.classArmName}`,
        id: item.id,
      })),
    )
    .find((item) => item.id === classId);

  const subjectName = data?.subjectName;



  // const generateBreadcrumbs = (pathname: string): BreadcrumbItem[] => {
  //   const pathParts = pathname
  //     .split("/")
  //     .filter((part) => part)
  //     .filter((item) => item !== "teacher");

  //   return pathParts.map((part, index) => {
  //     const path = `/teacher/${pathParts.slice(0, index + 1).join("/")}`;
  //     return {
  //       label: part.charAt(0).toUpperCase() + part.slice(1),
  //       path,
  //       isActive: index === pathParts.length - 1,
  //     };
  //   });
  // };


  // const breadcrumbs = generateBreadcrumbs(pathname);

  const [viewSubmissions, setViewSubmissions] = useState(false);

  const tabContent = [
    {
      key: "lessons",
      content: <Lesson />,
    },
    {
      key: "timetable",
      content: <TeachingTimetable />,
    },
    {
      key: "assessments",
      content: <Assessments viewSubmissions={viewSubmissions} setViewSubmissions={setViewSubmissions} />,
    },
    {
      key: "grades",
      content: <Grades gradeCards={gradeCards} teacherName="Peter James" classTeacherFor="Grade 2B" avatarUrl="" />,
    },
  ];

  const {assessmentAction} = useAssessmentActionStore()

  const handleValueChange = (value: string) => {
    setViewSubmissions(false);
  };
 

  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-[38px]">
        <div className="space-y-2">
          <div className="flex flex-wrap gap-6 justify-between items-center">
            {isLoading ? (
              <Skeleton className="h-6 w-20 bg-white" />
            ) : (
              <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{currentClass?.className || ""}</h1>
            )}
          </div>
          {/* Teaching breadcrumb navigation */}
          <div className="flex items-center gap-2 py-2 text-sm">
            <Link href="/teacher/teachings" className="text-gray-500 hover:text-gray-700">Teaching</Link>
            <ChevronRight size={16} className="text-gray-400" />
            <Link href={`/teacher/teachings/${classId}`}  className="text-gray-500 hover:text-gray-700">Subject</Link>
            <ChevronRight size={16} className="text-gray-400" />
            {isSubjectLoading ? (
              <span className="text-gray-500">Loading...</span>
            ) : (
              <Link href={`/teacher/teachings/${classId}/${subjectId}`} className="text-gray-500 hover:text-gray-700">
                {subjectName || "Subject"}
              </Link>
            )}
            <ChevronRight size={16} className="text-gray-400" />
            <span className="text-gray-900">{activeKey.charAt(0).toUpperCase() + activeKey.slice(1).toLowerCase()}</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row items-start gap-4">
        <div className="w-full">
          <CustomTabs viewSubmission={viewSubmissions} setViewSubmissions={setViewSubmissions} handleValueChange={handleValueChange} activeKey={activeKey} buttonClassName="px-[23.13px]" tabHeader={tabHeader} tabContent={tabContent} setActiveKey={setActiveKey} />
        </div>

        {!viewSubmissions && !assessmentAction && !["timetable", "grades"].includes(activeKey) && (
          <div className="space-y-4 w-full lg:w-fit">
            <div className="border">
              <Events />
            </div>
            <DailyEvent />
            <Messages />
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassInfo;
