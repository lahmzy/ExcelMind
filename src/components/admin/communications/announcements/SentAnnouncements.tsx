"use client";
import { Skeleton } from "@/components/ui/skeleton";
import { IAnnouncementItem, useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import React, { useMemo } from "react";
import AnnouncementSidebar from "./AnnouncementSidebar";
import EmptyAnnouncement from "./EmptyAnnouncement";
import SentCard from "./SentCard";

interface Props {
  data: IAnnouncementItem[];
  isLoading: boolean;
}

const SentAnnouncements = ({ data, isLoading }: Props) => {
  return (
    <div className="pt-4 flex gap-12 flex-wrap lg:flex-nowrap">
      <div className="space-y-[18px] max-w-[826px] w-full">
        {isLoading ? (
          <div className="space-y-4 px-5 ">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : data?.length > 0 ? (
          data?.filter((announcement) => !announcement.isScheduled)?.map((item) => <SentCard key={item.id} {...item} />)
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
