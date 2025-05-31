"use client";

import ClassInfo from "@/components/teacher/portal/teachings/ClassInfo";
import LiveClass from "@/components/teacher/portal/teachings/liveClass/LiveClass";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import useUserInfo from "@/hooks/useUserInfo";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

const Page = () => {
  const [channelName, setChannelName] = useState("");
  const { isLiveClass, setIsLiveClass } = useLiveClassStore();
  const { classArms } = useTeacherAssignedClass();
  const params = useParams();
  const classId = params.classId as string;
  const user = useUserInfo();

  const myTeachingClasses = classArms?.flatMap((item) =>
    item.classArms.flatMap((arm) => ({ name: `${item.className}-${arm.classArmName}`, id: arm.id })),
  );

  const myClassName = myTeachingClasses.find((item) => item.id === classId)?.name || "";

  // Generate a random room ID if not provided
  useEffect(() => {
    if (!channelName) {
      setChannelName("1323212323223");
    }
  }, [channelName]);

  function onLeave() {
    setIsLiveClass(false);
  }

  if (isLiveClass) {
    return (
      <div className="flex overflow-hidden flex-col gap-6">
        <div className="space-y-[38px]">
          <div className="space-y-2">
            <div className="flex flex-wrap gap-6 justify-between items-center">
              <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">{myClassName}</h1>
            </div>
          </div>
        </div>

        <div className="flex flex-col xl:flex-row items-start gap-4">
          {/* <ClassroomPage /> */}
          <LiveClass channelName={channelName} uid={user?.userId || ""} userName="Teacher" onLeave={onLeave} />
        </div>
      </div>
    );
  }
  return <ClassInfo />;
};

export default Page;
