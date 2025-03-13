"use client";

import DashboardNotificationItem from "@/components/teacher/DashboardNotificationItem";
import { useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";
import { useMemo } from "react";

const DashboardNotifications = () => {
  const { data } = useAnnouncements();

  const announcements = useMemo(() => {
    if (data) {
      return data
        ?.filter((announcement) => !announcement.isRead)
        ?.map((item) => {
          return {
            title: item.title,
            type: "warning" as "danger" | "success" | "warning",
            link: item.attachmentUrls,
            linkText: "Click here to view",
            content: item.content,
            id: item.id,
          };
        });
    }
    return [];
  }, [data]);

  if (data && data?.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6 mb-6">
      {announcements && announcements?.map((item, i) => <DashboardNotificationItem key={i} {...item} />)}
    </section>
  );
};

export default DashboardNotifications;
