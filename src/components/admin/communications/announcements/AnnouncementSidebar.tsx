import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Check, Clock, Send, X } from "lucide-react";
import React from "react";

interface Props {
  Icon: React.ReactNode;
  title: string;
  value: string;
  action?: boolean;
}
function StatCard({ Icon, title, value, action }: Props) {
  return (
    <Card className={cn("w-full max-w-[205px] rounded-[10px] border border-grey-200 shadow-none", action && "border-error-red")}>
      <CardHeader className="p-4 pb-3">
        <div className="flex items-center gap-3">
          <div className="bg-[#4BB5431A] size-8 min-w-8 min-h-8 rounded-full flex items-center justify-center">{Icon}</div>
          <CardTitle className="text-sm font-medium text-black">{title}</CardTitle>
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
  const data = [
    {
      title: "Total Sent",
      value: "1,234",
      Icon: <Check color="#4BB543" size={14} />,
    },
    {
      title: "Total Scheduled",
      value: "1,234",
      Icon: <Clock color="#292D32" size={14} />,
    },
    {
      title: "In Queue",
      value: "1,234",
      Icon: <Send color="#F8A60A" size={14} />,
    },
    {
      title: "Requires Attention",
      value: "1",
      Icon: <X color="#DB4A35" size={14} />,
      action: true,
    },
  ];
  return (
    <div className="space-y-3">
      {data.map((item) => (
        <StatCard key={item.title} {...item} />
      ))}
    </div>
  );
};

export default AnnouncementSidebar;
