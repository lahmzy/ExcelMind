"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminAnnouncements } from "@/hooks/graphql/queries/admin/useAdminAnnouncements";
import { cn } from "@/lib/utils";
import { Check, Clock, Send, X } from "lucide-react";
import React, { useMemo } from "react";

interface Props {
  Icon: React.ReactNode;
  title: string;
  value: string | number;
  action?: boolean;
}
function StatCard({ Icon, title, value, action }: Props) {
  return (
    <Card className={cn("w-full max-w-[205px] rounded-[10px] border border-grey-200 shadow-none", action && "border-error-red")}>
      <CardHeader className="p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="bg-[#4BB5431A] size-8 min-w-8 min-h-8 rounded-full flex items-center justify-center">{Icon}</div>
          <CardTitle className="text-sm font-medium text-black tracking-[0%]">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        <p className="font-bold text-lg text-[#474653]">{value}</p>
        {action && (
          <Button variant="link" className="px-0 text-primary-blue-200 font-bold text-xs">
            Click to Resend
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

const AnnouncementSidebar = () => {
  const { data } = useAdminAnnouncements();

  const ScheduledAnnouncementsList = useMemo(() => {
    if (data) {
      return data.filter((announcement) => announcement.isScheduled);
    }
    return [];
  }, [data]);

  const SentAnnouncementsList = useMemo(() => {
    if (data) {
      return data.filter((announcement) => !announcement.isScheduled && announcement.isPublished);
    }
    return [];
  }, [data]);
  
  const InQueueAnnouncementsList = useMemo(() => {
    if (data) {
      return data.filter((announcement) => !announcement.isPublished && !announcement.isScheduled);
    }
    return [];
  }, [data]);

  const options = [
    {
      title: "Total Sent",
      value: "0",
      Icon: <Check color="#4BB543" size={14} />,
    },
    {
      title: "Total Scheduled",
      value: "0",
      Icon: <Clock color="#292D32" size={14} />,
    },
    {
      title: "In Queue",
      value: "0",
      Icon: <Send color="#F8A60A" size={14} />,
    },
    // {
    //   title: "Failed",
    //   value: "0",
    //   Icon: <X color="#DB4A35" size={14} />,
    //   // action: true,
    // },
  ];
  return (
    <div className="lg:space-y-3 flex w-full lg:w-fit flex-row lg:flex-col gap-4 md:justify-between lg:justify-normal flex-wrap">
      <StatCard Icon={options[0].Icon} title={options[0].title} value={SentAnnouncementsList?.length || 0} />
      <StatCard Icon={options[1].Icon} title={options[1].title} value={ScheduledAnnouncementsList?.length || 0} />
      <StatCard Icon={options[2].Icon} title={options[2].title} value={InQueueAnnouncementsList?.length || 0} />
      {/*<StatCard Icon={options[3].Icon} title={options[3].title} value="0" /> */}
    </div>
  );
};

export default AnnouncementSidebar;
