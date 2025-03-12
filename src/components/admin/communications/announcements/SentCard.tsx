import AnnouncementInfo from "./AnnouncementInfo";

interface Props {
  title: string;
  description: string;
  image: string;
  isPublished: boolean;
  classLevels: string[];
  createdAt: string;
}

const SentCard = ({ title, description, image, isPublished, createdAt, classLevels }: Props) => {
  return (
    <AnnouncementInfo
      description={description}
      image={image || "/images/user.png"}
      title={title}
      createdAt={createdAt}
      classLevels={classLevels}
      isPublished={isPublished}
    />
  );
};

export default SentCard;
