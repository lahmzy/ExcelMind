import moment from "moment";
import React from "react";
import AnnouncementInfo from "./AnnouncementInfo";
interface Props {
  title: string;
  description: string;
  image: string;
  isPublished: boolean;
  classLevels: string[];
  createdAt: string;
  scheduledPublishAt: string;
}
const ScheduledCard = ({ title, description, image, isPublished, createdAt, classLevels, scheduledPublishAt }: Props) => {
  return (
    <AnnouncementInfo
      description={description}
      image={image || "/images/user.png"}
      title={title}
      createdAt={createdAt}
      classLevels={classLevels}
      isPublished={isPublished}
    >
      <hr className="my-3" />
      <p className="font-medium text-sm text-[#000]">
        Scheduled for: {moment(scheduledPublishAt).subtract(1, "hours").format("Do MMM, YYYY. hh:mm A")}
      </p>
    </AnnouncementInfo>
  );
};

export default ScheduledCard;
