"use client";

import { useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";

import { Loader } from "lucide-react";
import Group from "./Group";
import { groupByDateCategory } from "./NotificationTabs";

const AllNotifications = () => {
  const { data, isLoading } = useAnnouncements();

  const groupedData = data ? groupByDateCategory(data) : [];
  const rowsWithDataOnly = groupedData?.filter((item) => item.items.length > 0);
  return (
    <div className="p-4 space-y-6">
      {isLoading ? (
        <div className="flex items-center justify-center">
          <Loader className="animate-spin" />
        </div>
      ) : (
        rowsWithDataOnly.map((item) => <Group {...item} key={item.category} />)
      )}
    </div>
  );
};

export default AllNotifications;
