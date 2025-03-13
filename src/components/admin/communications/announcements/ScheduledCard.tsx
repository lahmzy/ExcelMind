import { IAnnouncementItem } from "@/hooks/graphql/queries/useAnnouncements";
import moment from "moment";
import React from "react";
import AnnouncementInfo from "./AnnouncementInfo";

const ScheduledCard = (data: IAnnouncementItem) => {
  return (
    <AnnouncementInfo {...data} >
      <hr className="my-3" />
      <p className="font-medium text-sm text-[#000]">
        Scheduled for: {moment(data?.scheduledPublishAt).subtract(1, "hours").format("Do MMM, YYYY. hh:mm A")}
      </p>
    </AnnouncementInfo>
  );
};

export default ScheduledCard;
