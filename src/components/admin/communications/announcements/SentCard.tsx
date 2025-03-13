import { IAnnouncementItem } from "@/hooks/graphql/queries/useAnnouncements";
import AnnouncementInfo from "./AnnouncementInfo";

const SentCard = (data: IAnnouncementItem) => {
  return <AnnouncementInfo {...data} />;
};

export default SentCard;
