"use client";

import DailyEvent from "@/components/teacher/portal/dashboard/DailyEvent";
import Events from "@/components/teacher/portal/dashboard/Events";
import Messages from "@/components/teacher/portal/dashboard/Messages";
import TeachingSubjectCard, { TeachingSubjectCardProps } from "@/components/teacher/portal/teachings/TeachingSubjectCard";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useParams } from "next/navigation";

const teachingSubjects: TeachingSubjectCardProps[] = [
  {
    subject: "Mathematics",
    studentEnrolled: "28/28", // or "28 of 28" – whatever format you prefer
    assignment: "2",
    quiz: "5",
    test: "6",
    index: 0,
  },
  {
    subject: "Further Mathematics",
    studentEnrolled: "10/28",
    assignment: "2",
    quiz: "6",
    test: "6",
    index: 1,
  },
  // add more subjects here...
];

const Page = () => {
  const { classArms } = useTeacherAssignedClass();
  const params = useParams<{ classId: string }>();
  const classId = params.classId;

  const myTeachingClasses = classArms?.flatMap((item) =>
    item.classArms.flatMap((arm) => ({ name: `${item.className}-${arm.classArmName}`, id: arm.id })),
  );

  const myClassName = myTeachingClasses.find((item) => item.id === classId)?.name || "";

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

        <div className="space-y-4 w-full lg:w-fit">
          <div className="border">
            <Events />
          </div>
          <DailyEvent />
          <Messages />
        </div>
      </div>
    </div>
  );
};

export default Page;
