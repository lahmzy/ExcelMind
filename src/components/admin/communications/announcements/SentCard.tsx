import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import AnnouncementInfo from "./AnnouncementInfo";

function generateBadgeColor(badgeColor: string) {
  switch (badgeColor) {
    case "sent":
      return "bg-[#4BB54326] text-success-green";
    case "in queue":
      return "bg-[#F8A60A33] text-warning-yellow";
    case "failed":
      return "bg-[#DB4A3533] text-error-red";
    default:
      return "bg-grey-500 text-white";
  }
}

interface Props {
  title: string;
  description: string;
  image: string;
}

const SentCard = ({}: Props) => {
  return (
    <AnnouncementInfo
      description="This is to remind all parents that the school resumes on the 6th of September, 2024 and you are required to pay
                all the fees on or before the 24th"
      image="/images/user.png"
      title="Fee Payment Reminder"
    >
      <div className="flex justify-between gap-6">
        <div className="flex gap-6 text-grey-400 font-medium text-sm leading-[18.9px]">
          <div className="flex ">
            <span>Delivered: </span>
            <span> 142</span>
          </div>
          <div className="flex">
            <span>Failed: </span>
            <span> 0</span>
          </div>
        </div>
        <Badge className={cn("font-medium text-sm py-1 px-2 rounded-[5px]", generateBadgeColor("sent"))}>Sent</Badge>
      </div>
    </AnnouncementInfo>
  );
};

export default SentCard;
