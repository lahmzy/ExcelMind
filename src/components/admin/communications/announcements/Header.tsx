// import CreateAnnouncement from "@/components/shared/CreateAnnouncement";
import { GET_ADMIN_ANNOUNCEMENTS } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
import { VolumeHigh } from "iconsax-react";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import React from "react";

const CreateAnnouncement = dynamic(() => import("@/components/shared/CreateAnnouncement"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader className="animate-spin" />
    </div>
  ),
});
const Header = () => {
  return (
    <div className="flex flex-wrap gap-6 justify-between items-center">
      <div className="">
        <h2 className="mb-2 font-bold text-2xl text-black">Announcements</h2>
        <p className="font-medium text-base text-grey-500">Manage and send announcements to parents and students</p>
      </div>

      <CreateAnnouncement isAdminContext={true}>
        <div className="bg-custom-blue flex gap-2  items-center h-auto shadow-sm py-[11.5px] px-4 rounded-[5px] shadow-[#DBE5F0] text-sm">
          Create Announcement
        </div>
      </CreateAnnouncement>
    </div>
  );
};

export default Header;
