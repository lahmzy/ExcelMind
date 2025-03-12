"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MARK_ALL_AS_READ } from "@/hooks/graphql/mutations/students/auth/mutation";
import { GET_STUDENT_ANNOUNCEMENT, IAnnouncementItem, useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";
import { useMutation } from "@apollo/client";
import { Loader } from "lucide-react";
import moment from "moment";
import { toast } from "sonner";
import AllNotifications from "./AllNotifications";
import UnreadNotifications from "./UnreadNotifications";
export const groupByDateCategory = (items: IAnnouncementItem[]) => {
  const today = moment().startOf("day");
  const yesterday = moment().subtract(1, "days").startOf("day");
  const lastWeek = moment().subtract(7, "days").startOf("day");

  const groups = {
    today: [] as IAnnouncementItem[],
    yesterday: [] as IAnnouncementItem[],
    lastWeek: [] as IAnnouncementItem[],
    others: [] as IAnnouncementItem[],
  };

  items.forEach((item) => {
    const itemDate = moment(item.created_at);
    if (itemDate.isSame(today, "d")) {
      groups.today.push(item);
    } else if (itemDate.isSame(yesterday, "d")) {
      groups.yesterday.push(item);
    } else if (itemDate.isAfter(lastWeek)) {
      groups.lastWeek.push(item);
    } else {
      groups.others.push(item);
    }
  });

  return (Object.keys(groups) as Array<keyof typeof groups>).map((category) => ({
    category,
    items: groups[category],
  }));
};

const tabContent = [
  {
    key: "all",
    content: <AllNotifications />,
  },
  {
    key: "unread",
    content: <UnreadNotifications />,
  },
];

const tabHeader = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Unread",
    value: "unread",
  },
];
const NotificationTabs = () => {
  const { data, isLoading } = useAnnouncements();

  const [markAsRead, { loading }] = useMutation(MARK_ALL_AS_READ, {
    onCompleted: (data) => {
      console.log({ data });
      if (data?.student_markAllAnnouncementsAsRead.status === "error") {
        toast.error(data.student_markAllAnnouncementsAsRead.message || "An error occurred while performing the operation");
        return;
      }
      if (data?.student_markAllAnnouncementsAsRead.status === "success") {
        toast.success(data.student_markAllAnnouncementsAsRead.message || "Announcements marked as read successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to mark announcements as read");
    },
    refetchQueries: [{ query: GET_STUDENT_ANNOUNCEMENT }],
  });

  function markAllAsRead() {
    const unreadNotificationIds = data?.filter((item) => !item.isRead)?.flatMap((item) => item.id);
    if (unreadNotificationIds?.length) {
      markAsRead({
        variables: {
          announcementId: unreadNotificationIds,
        },
      });
    } else {
      toast.info("No unread announcements to mark as read");
    }
  }
  return (
    <Tabs defaultValue={tabHeader[0].value} className="w-full bg-white flex-1 rounded-t-[8px] min-h-[70vh]">
      <div className="flex justify-between items-center border-b p-4">
        <div className="flex gap-4">
          <TabsList className="flex w-full p-[2px] bg-[#FBFDFE]">
            {tabHeader.map((tab) => (
              <TabsTrigger
                key={tab.value}
                className="data-[state=active]:text-black text-grey-400 data-[state=active]:shadow-none py-[6px] h-full px-3 text-base font-medium shadow-none"
                value={tab.value}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <Button variant="link" className="" onClick={markAllAsRead} disabled={isLoading || loading}>
          {isLoading || loading ? <Loader className="animate-spin" /> : "Mark all as read"}
        </Button>
      </div>
      {tabContent.map((item) => (
        <TabsContent key={item.key} value={item.key}>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default NotificationTabs;
