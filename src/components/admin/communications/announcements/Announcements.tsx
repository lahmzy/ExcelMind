"use client";
import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import { useAdminAnnouncements } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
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
  const [filter, setFilter] = useState("all");
  const { data, isLoading } = useAdminAnnouncements({ isPublished: filter === "inQueue" ? false : true });

  console.log({ data });
  return (
    <section>
      <div>
        <div>
          <CustomTabs
            tabContent={[
              { key: "sent", content: <SentAnnouncements data={data || []} isLoading={isLoading} /> },
              { key: "scheduled", content: <ScheduledAnnouncement /> },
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
