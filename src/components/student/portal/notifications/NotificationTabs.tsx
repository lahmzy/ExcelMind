"use client";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AllNotifications from "./AllNotifications";
import UnreadNotifications from "./UnreadNotifications";

const tabContent = [
  {
    key: "all",
    content: <AllNotifications />,
  },
  {
    key: "unread",
    content: <UnreadNotifications />,
  },
];

const tabHeader = [
  {
    label: "All",
    value: "all",
  },
  {
    label: "Unread",
    value: "unread",
  },
];
const NotificationTabs = () => {
  return (
    <Tabs defaultValue={tabHeader[0].value} className="w-full bg-white flex-1 rounded-t-[8px] min-h-[70vh]">
      <div className="flex justify-between items-center border-b p-4">
        <div className="flex gap-4">
          <TabsList className="flex w-full p-[2px] bg-[#FBFDFE]">
            {tabHeader.map((tab) => (
              <TabsTrigger
                key={tab.value}
                className="data-[state=active]:text-black text-grey-400 data-[state=active]:shadow-none py-[6px] h-full px-3 text-base font-medium shadow-none"
                value={tab.value}
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
        <Button variant="link" className="">
          Mark all as read
        </Button>
      </div>
      {tabContent.map((item) => (
        <TabsContent key={item.key} value={item.key}>
          {item.content}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default NotificationTabs;
