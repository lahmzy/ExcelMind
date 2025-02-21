import AnnouncementHeader from "@/components/teacher/portal/announcement/AnnouncementHeader";
import AnnouncementTabs from "@/components/teacher/portal/announcement/AnnouncementTabs";
import React from "react";

const page = () => {
  return (
    <div className="space-y-[38px]">
      <AnnouncementHeader />
      <main>
        <AnnouncementTabs />
      </main>
    </div>
  );
};

export default page;
