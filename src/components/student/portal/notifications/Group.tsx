import { MARK_ONE_AS_READ } from "@/hooks/graphql/mutations/students/auth/mutation";
import { GET_STUDENT_ANNOUNCEMENT, IAnnouncementItem } from "@/hooks/graphql/queries/student/useAnnouncements";
import { useMutation } from "@apollo/client";
import { GoogleDrive, Link, Youtube } from "iconsax-react";
import moment from "moment";
import Markdown from "react-markdown";
import { toast } from "sonner";
import TurndownService from "turndown";

function Notification({ content, created_at, id, attachmentUrls, isRead }: IAnnouncementItem) {
  const turndownService = new TurndownService();
  const description = turndownService.turndown(content || "");

  function generateIcon(link: string) {
    if (link.includes("youtube.com")) {
      return <Youtube size={24} color="#094989" />;
    }
    if (link.includes("drive.google.com")) {
      return <GoogleDrive size={24} color="#094989" />;
    }
    return <Link size={24} color="#094989" />;
  }

  const [markOneAsRead] = useMutation(MARK_ONE_AS_READ, {
    onCompleted: (data) => {
      console.log({ data });
      if (data?.student_markAnnouncementAsRead.status === "error") {
        toast.error(data.student_markAnnouncementAsRead.message || "An error occurred while performing the operation");
        return;
      }
      if (data?.student_markAnnouncementAsRead.status === "success") {
        toast.success(data.student_markAnnouncementAsRead.message || "Announcement marked as read successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to mark announcement as read");
    },
    refetchQueries: [{ query: GET_STUDENT_ANNOUNCEMENT }],
    variables: { announcementId: id },
  });

  function markAsRead() {
    if (isRead) return;
    markOneAsRead();
  }
  return (
    <div
      tabIndex={0}
      role="button"
      aria-label="mark notification as read"
      onClick={markAsRead}
      className="group py-2 px-4 space-y-2 hover:bg-primary-blue-100 rounded-[8px] transition-all duration-300 w-full "
    >
      <div className="font-medium text-sm text-black tracking-[0%]">
        <Markdown>{description}</Markdown>
      </div>
      <div className="flex items-center gap-4">
        <p className="text-xs text-grey-500 tracking-[0%]">{moment(created_at).fromNow()}</p>
        {!isRead && <div className="size-2 rounded-full bg-accent-orange-200"></div>}
      </div>

      {attachmentUrls?.length > 0 && (
        <div className="flex gap-4">
          {attachmentUrls.map((item, i) => (
            <a
              href={item}
              target="_blank"
              key={i}
              className="px-2.5 py-3 rounded-[100px] bg-[#FBFDFE] border-[0.5px] border-grey-300 flex justify-center items-center gap-2.5 group-hover:bg-[#107FEF26]"
            >
              {generateIcon(item)}
              <span className="line-clamp-1 text-black">{item}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

interface Props {
  category: string;
  items: IAnnouncementItem[];
}
const Group = ({ category, items }: Props) => {
  return (
    <div>
      <div className="flex gap-2 items-center mb-3">
        <p className="text-xs tracking-[0%] text-grey-500 capitalize">{category || ""}</p>
        <div className="flex-1 h-[1px] w-full bg-[#CDDBEA]"></div>
      </div>
      <div className=" space-y-4">{items?.map((item, i) => <Notification {...item} key={i} />)}</div>
    </div>
  );
};

export default Group;
