import { useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";
import React from "react";
import Group from "./Group";
import { groupByDateCategory } from "./NotificationTabs";

const UnreadNotifications = () => {
  const { data } = useAnnouncements();
  const groupedData = data ? groupByDateCategory(data) : [];
  const rowsWithDataOnly = groupedData?.filter((item) => item.items.length > 0);

  return (
    <div className="p-4 space-y-6">
      {rowsWithDataOnly.map((item) => (
        <Group {...item} key={item.category} />
      ))}
    </div>
  );
};

export default UnreadNotifications;
