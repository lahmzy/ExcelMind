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
  const { data } = useAnnouncements();
  const [filter, setFilter] = useState("all");
  return (
    <section>
      <div>
        <div>
          <CustomTabs
            tabContent={[
              { key: "sent", content: <SentAnnouncements /> },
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
                { label: "Sent", value: "sent" },
                { label: "In Queue", value: "in queue" },
                { label: "Failed", value: "failed" },
              ]}
            />
          </CustomTabs>
        </div>
      </div>
    </section>
  );
};

export default Announcements;
