"use client";

import EmptyAnnouncement from "@/components/admin/communications/announcements/EmptyAnnouncement";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import React from "react";
import AnnouncementItem from "./AnnouncementItem";

const All = () => {
  const { data, isLoading } = useAnnouncements();
  console.log({ data });

  return (
    <div>
      {isLoading ? (
        <div className="space-y-4 px-5">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : data && data.length > 0 ? (
        [...Array(6)].map((_, i) => <AnnouncementItem key={i} />)
      ) : (
        <div className="px-4">
          <EmptyAnnouncement />
        </div>
      )}
    </div>
  );
};

export default All;
