"use client";

import EmptyAnnouncement from "@/components/admin/communications/announcements/EmptyAnnouncement";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import React from "react";
import AnnouncementItem from "./AnnouncementItem";

const All = ({ filterByClass }: { filterByClass?: string }) => {
  const { data, isLoading } = useAnnouncements({
    classIds: filterByClass ? [filterByClass] : [],
  });

  return (
    <div>
      {isLoading ? (
        <div className="space-y-4 px-5">
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
          <Skeleton className="h-28 w-full" />
        </div>
      ) : data && data?.length > 0 ? (
        data?.map((item, i) => <AnnouncementItem key={i} {...item} />)
      ) : (
        <div className="px-4">
          <EmptyAnnouncement />
        </div>
      )}
    </div>
  );
};

export default All;
