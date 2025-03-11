import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { More } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import React, { PropsWithChildren } from "react";
import Markdown from "react-markdown";
import TurndownService from "turndown";

interface Props extends PropsWithChildren {
  title: string;
  image: string;
  description: string;
  createdAt: string;
  classLevels: string[];
  isPublished: boolean;
}

function generateBadgeColor(badgeColor: string) {
  switch (badgeColor) {
    case "sent":
      return "bg-[#4BB54326] text-success-green";
    case "in queue":
      return "bg-[#F8A60A33] text-warning-yellow";
    case "failed":
      return "bg-[#DB4A3533] text-error-red";
    default:
      return "bg-grey-500 text-white";
  }
}

const AnnouncementInfo = ({ children, title, description, image, createdAt, classLevels, isPublished }: Props) => {
  const turndownService = new TurndownService();
  const content = turndownService.turndown(description || "");
  return (
    <Card className="border bg-grey-100 bg-white shadow-sm rounded-[8px] shadow-[#DBE5F066]">
      <CardContent className="p-6">
        <div className="flex gap-3">
          <div className="flex flex-1 gap-3">
            <div className="min-w-[40px]">
              <Image src={image} alt="logo" width={40} height={40} className="size-10 rounded-full object-cover object-top" />
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-base font-bold text-[#000] leading-[17.6px]">{title}</p>
                <Badge
                  className={cn(
                    "font-medium text-sm py-1 px-2 tracking-[0%] rounded-[5px]",
                    generateBadgeColor(isPublished ? "sent" : "in queue"),
                  )}
                >
                  {isPublished ? "Sent" : "In Queue"}
                </Badge>
              </div>
              <div className="text-black text-base leading-[21.6px]">
                <Markdown>{content}</Markdown>
              </div>

              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Image src="/icons/calendar.svg" alt="calendar" width={16} height={16} className="size-4" />
                  <p className="font-medium text-sm text-grey-400">{moment(createdAt).format("D/M/yyyy hh:mm A")}</p>
                </div>
                <div className="flex gap-2 items-center">
                  <Image src="/icons/people.png" alt="calendar" width={16} height={16} className="size-4" />
                  <div className="flex gap-2 items-center">
                    {classLevels?.map((cls, i) => (
                      <Badge className="bg-grey-100 rounded-[5px] p-1" key={i}>
                        <span className="font-medium text-[10px] text-grey-500">{cls}</span>
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <More size={20} color="#566676" className="rotate-90" />
          </div>
        </div>
        <hr className="my-3" />
        {children}
      </CardContent>
    </Card>
  );
};

export default AnnouncementInfo;
