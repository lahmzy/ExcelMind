import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Loader } from "lucide-react";
import dynamic from "next/dynamic";
import EmptyAnnouncement from "./EmptyAnnouncement";
import SentCard from "./SentCard";

const ScheduledAnnouncement = dynamic(() => import("./ScheduledAnnouncements"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader className="animate-spin" />
    </div>
  ),
});

const AnnouncementSidebar = dynamic(() => import("./AnnouncementSidebar"), {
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
            <Tabs defaultValue="sent" className="w-full">
              <div className="flex justify-between items-center max-w-[826px]">
                <div className="flex gap-4">
                  <TabsList className="grid w-full grid-cols-2 rounded-[100px] p-[2px] border border-grey-200 bg-[#FBFDFE]">
                    <TabsTrigger
                      className="data-[state=active]:bg-primary-blue-300 data-[state=active]:text-white data-[state=active]:rounded-[100px] py-[6px] h-full px-3 text-xs font-medium"
                      value="sent"
                    >
                      Sent Messages
                    </TabsTrigger>
                    <TabsTrigger
                      className="data-[state=active]:bg-primary-blue-300 data-[state=active]:text-white data-[state=active]:rounded-[100px] py-[6px] h-full px-3 text-xs font-medium"
                      value="scheduled"
                    >
                      Scheduled Messages
                    </TabsTrigger>
                  </TabsList>
                  <div className="rounded-[100px] flex gap-3 items-center border border-grey-200 pl-2">
                    <span className="font-medium text-xs text-grey-400">Status</span>
                    <select name="status" id="status" className="rounded-[100px] bg-grey-100 p-2 font-medium text-xs text-black">
                      <option value="all">All</option>
                    </select>
                  </div>
                </div>
                <p className="font-medium text-base text-[#000]">12 Announcement</p>
              </div>
              <TabsContent value="sent">
                <div className="pt-4 flex gap-12 flex-wrap">
                  <div className="space-y-[18px] max-w-[826px]">
                    <SentCard title="" description="" image="" />
                    <SentCard title="" description="" image="" />
                  </div>
                  <AnnouncementSidebar />
                </div>
              </TabsContent>
              <TabsContent value="scheduled">
                <ScheduledAnnouncement />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      )}
    </section>
  );
};

export default Announcements;
