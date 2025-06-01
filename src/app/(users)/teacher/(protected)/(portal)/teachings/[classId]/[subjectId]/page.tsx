


"use client";

import ClassInfo from "@/components/teacher/portal/teachings/ClassInfo";
import LiveClass from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { useParams } from "next/navigation";

const Page = () => {
  const { isLiveClass } = useLiveClassStore();
  const { classArms } = useTeacherAssignedClass();
  const params = useParams();
  const classId = params.classId as string;

  const myTeachingClasses = classArms?.flatMap((item) =>
    item.classArms.flatMap((arm) => ({ name: `${item.className}-${arm.classArmName}`, id: arm.id })),
  );

  const myClassName = myTeachingClasses.find((item) => item.id === classId)?.name || "";

  if (isLiveClass) {
    return (
      <div className="flex flex-col gap-6">
        <div className="space-y-[38px]">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-6 justify-between items-center">
              <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{myClassName}1</h1>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-start gap-4">
          <LiveClass />
        </div>
      </div>
    );
  }
  return <ClassInfo />;
};

export default Page;

