import { Skeleton } from "@/components/ui/skeleton";
import { useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import React, { useMemo } from "react";
import AnnouncementSidebar from "./AnnouncementSidebar";
import EmptyAnnouncement from "./EmptyAnnouncement";
import ScheduledCard from "./ScheduledCard";

const ScheduledAnnouncements = () => {
  const { data, isLoading } = useAnnouncements();

  const ScheduledAnnouncementsList = useMemo(() => {
    if (data) {
      return data.filter((announcement) => announcement.isScheduled);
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
        ) : ScheduledAnnouncementsList?.length > 0 ? (
          ScheduledAnnouncementsList?.filter((announcement) => announcement.isScheduled)?.map((item) => (
            <ScheduledCard
              key={item.id}
              title={item.title}
              description={item.content}
              image={item.author.avatarUrl}
              isPublished={item.isPublished}
              createdAt={item.created_at}
              classLevels={item.applicableClasses.flatMap((cls) =>
                cls.classArms.flatMap((arm) => `${cls.className} ${arm.name}`),
              )}
              scheduledPublishAt={item.scheduledPublishAt}
            />
          ))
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

export default ScheduledAnnouncements;
