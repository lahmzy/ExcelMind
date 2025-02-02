import React from "react";
import AnnouncementInfo from "./AnnouncementInfo";

const ScheduledCard = () => {
  return (
    <AnnouncementInfo
      description="This is to remind all parents that the school resumes on the 6th of September, 2024 and you are required to pay
                all the fees on or before the 24th"
      image="/images/user.png"
      title="Fee Payment Reminder"
    >
      <p className="font-medium text-sm text-[#000]">Scheduled for: 20 Jan, 2024. 12:00 PM</p>
    </AnnouncementInfo>
  );
};

export default ScheduledCard;
