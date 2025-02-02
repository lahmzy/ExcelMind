import React from "react";
import SentCard from "./SentCard";
import AnnouncementSidebar from "./AnnouncementSidebar";

const SentAnnouncements = () => {
  return (
    <div className="pt-4 flex gap-12 flex-wrap">
      <div className="space-y-[18px] max-w-[826px]">
        <SentCard title="" description="" image="" />
        <SentCard title="" description="" image="" />
      </div>
      <AnnouncementSidebar />
    </div>
  );
};

export default SentAnnouncements;
