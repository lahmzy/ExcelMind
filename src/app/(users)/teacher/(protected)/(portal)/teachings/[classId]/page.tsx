"use client";

import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import Events from "@/components/teacher/portal/dashboard/Events";
import Messages from "@/components/teacher/portal/dashboard/Messages";
import TeachingSubjectCard, { TeachingSubjectCardProps } from "@/components/teacher/portal/teachings/TeachingSubjectCard";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useParams } from "next/navigation";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import { usePathname } from "next/navigation";
import useTermSession from "@/store/attendance-store";
import { useTeacherTerms } from "@/hooks/graphql/queries/teacher/useTeacherTerms";
import { useEffect } from "react";
import { useTeacherGetAllSubjects } from "@/hooks/graphql/queries/teacher/useTeacherGetAllSubjects";
import { Skeleton } from "@/components/ui/skeleton";

const Page = () => {
  const { classArms } = useTeacherAssignedClass();
  const params = useParams<{ classId: string }>();
  const classId = params.classId;
  const pathname = usePathname();

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();
  
  // Find the class details to get classLevelId
  const currentClass = classArms?.flatMap(item => 
    item.classArms.map(arm => ({
      id: arm.id,
      name: `${item.className}-${arm.classArmName}`,
      classLevelId: item.id // classLevelId corresponds to the parent class's id
    }))
  ).find(c => c.id === classId);

  // Use the new hook to fetch subjects data
  const { subjects, isLoading, error } = useTeacherGetAllSubjects(
    currentClass?.id || ""
  );

  const myTeachingClasses = classArms?.flatMap((item) =>
    item.classArms.flatMap((arm) => ({ name: `${item.className}-${arm.classArmName}`, id: arm.id })),
  );

  const myClassName = myTeachingClasses?.find((item) => item.id === classId)?.name || "";
  
  const {data: schoolSubjects} = useSchoolSubjects();
  
  const subjectNames = schoolSubjects?.map((s) => s.subjectName) ?? [];

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }
  }, [schoolTerm, setTerm]);

  // Map the subjects data to TeachingSubjectCard props
  const mappedSubjects: TeachingSubjectCardProps[] = subjects.map((subject, index) => {
    // Find assessment counts by type
    const assignmentCount = subject.assessments.find(a => a.type === "ASSIGNMENT")?.count.toString() || "0";
    const quizCount = subject.assessments.find(a => a.type === "QUIZ")?.count.toString() || "0";
    const testCount = subject.assessments.find(a => a.type === "TEST")?.count.toString() || "0";
    
    return {
      subjectName: subject.subjectName,
      studentEnrolled: subject.studentEnrolled,
      assignment: assignmentCount,
      quiz: quizCount,
      test: testCount,
      index,
      subjectId: subject.id
    };
  });

  // Loading skeleton
  const SubjectCardSkeleton = () => (
    <div className="w-full p-4 border rounded-lg">
      <Skeleton className="h-6 w-1/3 mb-4" />
      <div className="flex gap-4 mb-2">
        <Skeleton className="h-4 w-1/4" />
        <Skeleton className="h-4 w-1/4" />
      </div>
      <div className="flex gap-2 mt-4">
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-20" />
        <Skeleton className="h-8 w-20" />
      </div>
    </div>
  );

  return (
    <div>
      <header>
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{myClassName}</h1>
      </header>
      <div className="flex flex-col xl:flex-row items-start gap-4 mt-6">
        <div className="w-full">
          <main className="flex flex-col gap-4">
            {isLoading ? (
              // Show loading skeleton while data is being fetched
              <>
                <SubjectCardSkeleton />
                <SubjectCardSkeleton />
                <SubjectCardSkeleton />
              </>
            ) : error ? (
              // Show error message if there's an error
              <div className="p-4 border border-red-300 bg-red-50 rounded-lg text-red-600">
                Error loading subjects. Please try again later.
              </div>
            ) : mappedSubjects.length === 0 ? (
              // Show a message if no subjects found
              <div className="p-4 border border-gray-300 bg-gray-50 rounded-lg">
                No subjects found for this class.
              </div>
            ) : (
              // Display actual subjects
              mappedSubjects.map((item, index) => (
                <TeachingSubjectCard {...item} key={index} />
              ))
            )}
          </main>
        </div>

        {/* <div className="space-y-4 w-full lg:w-fit">
          <div className="border">
            <Events />
          </div>
          <DailyEvent />
          <Messages />
        </div> */}
      </div>
    </div>
  );
};

export default Page;
