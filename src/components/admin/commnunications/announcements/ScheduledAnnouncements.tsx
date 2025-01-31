import React from "react";
import ScheduledCard from "./ScheduledCard";
import AnnouncementSidebar from "./AnnouncementSidebar";

const ScheduledAnnouncements = () => {
  return (
    <div className="pt-4 flex gap-12 flex-wrap">
      <div className="space-y-[18px] max-w-[826px]">
        <ScheduledCard />
        <ScheduledCard />
      </div>
      <AnnouncementSidebar />
    </div>
  );
};

export default ScheduledAnnouncements;
