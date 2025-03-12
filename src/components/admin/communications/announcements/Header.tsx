import CreateAnnouncement from "@/components/shared/CreateAnnouncement";
import React from "react";

const Header = () => {
  return (
    <div className="flex justify-between items-center">
      <div className="">
        <h2 className="mb-2 font-bold text-2xl text-black">Announcements</h2>
        <p className="font-medium text-base text-grey-500">Manage and send announcements to parents and students</p>
      </div>
      <CreateAnnouncement />
    </div>
  );
};

export default Header;
