"use client";

import CreateAnnouncement from "@/components/shared/CreateAnnouncement";
import { useTeacherAssignedClass } from "@/hooks/graphql/queries/teacher/useTeacherAssignedClass";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import { VolumeHigh } from "iconsax-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const DashboardHeader = () => {
  const { user, isLoading } = useCurrentUser();
  const { classTeacherFor } = useTeacherAssignedClass();
  const router = useRouter();

  // useEffect(() => {
  //   if (classTeacherFor && classTeacherFor.length === 0) {
  //     router.push("/teacher/teachings");
  //   }
  // }, [classTeacherFor]);

  return (
    <div className="flex flex-wrap gap-6 justify-between items-center">
      <div className="">
        <h1 className="font-bold text-2xl text-black tracking-[0%] leading-[32.4px]">Welcome Back, {user?.firstName || ""}</h1>
        {classTeacherFor && classTeacherFor?.length > 0 ? (
          <p className="font-medium text-base tracking-[0%] text-grey-500">
            {`${classTeacherFor[0].className} - ${classTeacherFor[0].classArms[0].classArmName}`} Class Teacher
          </p>
        ) : null}
      </div>
      <div className="flex gap-4">
        {/* <Button className="text-custom-blue bg-white border-[0.5px] border-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          <VolumeHigh color="#094989" size={20} />
          Make Announcement
        </Button> */}
        <CreateAnnouncement>
          <div className="text-custom-blue bg-white border-[0.5px] border-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm flex items-center gap-2">
            <VolumeHigh color="#094989" size={20} />
            Make Announcement
          </div>
        </CreateAnnouncement>
        {/* <Button className="bg-custom-blue h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          <Calendar2 color="#FFF" size={20} />
          Create Timetable
        </Button> */}
      </div>
    </div>
  );
};

export default DashboardHeader;
