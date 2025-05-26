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

const teachingSubjects: TeachingSubjectCardProps[] = [
  {
    subjectName: "Mathematics",
    studentEnrolled: "28/28", // or "28 of 28" – whatever format you prefer
    assignment: "2",
    quiz: "5",
    test: "6",
    index: 0,
    subjectId:"0583de64-391f-40a9-b619-236ace6449cd"

  },
  {
    subjectName: "Further Mathematics",
    studentEnrolled: "10/28",
    assignment: "2",
    quiz: "6",
    test: "6",
    index: 1,
    subjectId:"0583de64-391f-40a9-b619-236ace6449cd"
  },
  
];

const Page = () => {
  const { classArms } = useTeacherAssignedClass();
  const params = useParams<{ classId: string }>();
  const classId = params.classId;
  const pathname = usePathname();

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTeacherTerms();

  const myTeachingClasses = classArms?.flatMap((item) =>
    item.classArms.flatMap((arm) => ({ name: `${item.className}-${arm.classArmName}`, id: arm.id })),
  );

  const myClassName = myTeachingClasses.find((item) => item.id === classId)?.name || "";
  
   const {data: schoolSubjects} = useSchoolSubjects();
  
   const subjectNames = schoolSubjects?.map((s) => s.subjectName) ?? [];

   useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm)
      if (currentTerm) {
        setTerm({ termId:currentTerm?.id, termLabel: currentTerm.name});
      }
    }

   
  }, [schoolTerm, setTerm]);


  return (
    <div>
      <header>
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{myClassName}</h1>
      </header>
      <div className="flex flex-col xl:flex-row  items-start gap-4 mt-6">
        <div className="w-full">
          <main className="flex flex-col gap-4">
            {teachingSubjects.map((item, index) => (
              <TeachingSubjectCard {...item} key={index} />
            ))}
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
