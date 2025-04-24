"use client";
import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import { useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import SentAnnouncements from "./SentAnnouncements";

const ScheduledAnnouncement = dynamic(() => import("./ScheduledAnnouncements"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader className="animate-spin" />
    </div>
  ),
});

const Announcements = () => {
  const { data, isLoading } = useAnnouncements();
  const [filter, setFilter] = useState("all");

  const sentAnnouncements = data
    ?.filter((item) => !item.isScheduled)
    .filter(
      (item) => filter === "all" || (filter === "isPublished" && item.isPublished) || (filter === "inQueue" && !item.isPublished),
    );
  const scheduledAnnouncements = data?.filter((item) => item.isScheduled);

  return (
    <section>
      <div>
        <div>
          <CustomTabs
            tabContent={[
              { key: "sent", content: <SentAnnouncements data={sentAnnouncements || []} isLoading={isLoading} /> },
              { key: "scheduled", content: <ScheduledAnnouncement data={scheduledAnnouncements || []} isLoading={isLoading} /> },
            ]}
            tabHeader={[
              { label: "Sent", value: "sent" },
              { label: "Scheduled", value: "scheduled" },
            ]}
            total={`${data?.length || 0} ${data && data?.length > 1 ? "Announcements" : "Announcement"}`}
          >
            <CustomSelect
              label="Status"
              options={[
                { label: "All", value: "all" },
                { label: "Sent", value: "isPublished" },
                { label: "In Queue", value: "inQueue" },
              ]}
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </CustomTabs>
        </div>
      </div>
    </section>
  );
};

export default Announcements;
