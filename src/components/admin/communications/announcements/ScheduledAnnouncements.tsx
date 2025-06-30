import { Skeleton } from "@/components/ui/skeleton";
import { useAdminAnnouncements } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
import AnnouncementSidebar from "./AnnouncementSidebar";
import EmptyAnnouncement from "./EmptyAnnouncement";
import ScheduledCard from "./ScheduledCard";

const ScheduledAnnouncements = () => {
  const { data, isLoading } = useAdminAnnouncements({ isScheduled: true });

  return (
    <div className="pt-4 flex gap-12 flex-wrap">
      <div className="space-y-[18px] max-w-[826px] w-full">
        {isLoading ? (
          <div className="space-y-4 px-5 ">
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        ) : data && data?.length > 0 ? (
          data?.map((item) => <ScheduledCard key={item.id} {...item} />)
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
