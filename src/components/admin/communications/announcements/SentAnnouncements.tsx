"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import React, { useMemo } from "react";
import AnnouncementSidebar from "./AnnouncementSidebar";
import EmptyAnnouncement from "./EmptyAnnouncement";
import SentCard from "./SentCard";

const SentAnnouncements = () => {
  const { data, isLoading } = useAnnouncements();

  console.log({ data });
  const sentAnnouncementsList = useMemo(() => {
    if (data) {
      return data.filter((announcement) => announcement.isPublished);
    }
    return [];
  }, [data]);

  return (
    <div className="pt-4 flex gap-12 flex-wrap">
      <div className="space-y-[18px] max-w-[826px] w-full">
        {isLoading ? (
          <div className="space-y-4 px-5 ">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : sentAnnouncementsList?.length > 0 ? (
          sentAnnouncementsList
            ?.filter((announcement) => announcement.isPublished)
            ?.map((item) => <SentCard key={item.id} {...item} />)
        ) : (
          <div className="px-4">
            <EmptyAnnouncement />
          </div>
        )}
      </div>
      <AnnouncementSidebar />
    </div>
  );
};

export default SentAnnouncements;
