import CustomSelect from "@/components/select/CustomSelect";
import CustomTabs from "@/components/tabs/Tabs";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import EmptyAnnouncement from "./EmptyAnnouncement";
import SentAnnouncements from "./SentAnnouncements";

const ScheduledAnnouncement = dynamic(() => import("./ScheduledAnnouncements"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader className="animate-spin" />
    </div>
  ),
});


const Announcements = () => {
  const isEmpty = false;
  return (
    <section>
      {isEmpty ? (
        <EmptyAnnouncement />
      ) : (
        <div>
          <div>
            <CustomTabs
              tabContent={[
                { key: "sent", content: <SentAnnouncements /> },
                { key: "scheduled", content: <ScheduledAnnouncement /> },
              ]}
              tabHeader={[
                { label: "Sent Messages", value: "sent" },
                { label: "Scheduled Messages", value: "scheduled" },
              ]}
              total="12 Announcements"
            >
              <CustomSelect label="Status" options={[{ label: "All", value: "all" }]} />
            </CustomTabs>
          </div>
        </div>
      )}
    </section>
  );
};

export default Announcements;
