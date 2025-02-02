import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import React, { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  title: string;
  image: string;
  description: string;
}

const AnnouncementInfo = ({ children, title, description, image }: Props) => {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="">
          <div className="flex gap-3">
            <div className="min-w-[40px]">
              <Image src={image} alt="logo" width={40} height={40} className="size-10 rounded-full object-cover object-top" />
            </div>
            <div className="flex-1 space-y-4">
              <p className="text-base font-bold text-[#000] leading-[17.6px]">{title}</p>
              <p className="text-base text-black leading-[21.6px]">{description}</p>
              <div className="flex gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Image src="/icons/calendar.svg" alt="calendar" width={16} height={16} className="size-4" />
                  <p className="font-medium text-sm text-grey-400">01/05/2025 9:00PM</p>
                </div>
                <div className="flex gap-2 items-center">
                  <Image src="/icons/people.png" alt="calendar" width={16} height={16} className="size-4" />
                  <Badge className="bg-grey-100 rounded-[5px] p-1">
                    <span className="font-medium text-[10px] text-grey-500">JSS 1 - GOLD</span>
                  </Badge>
                </div>
              </div>
            </div>
          </div>
          <hr className="mt-3 mb-5" />
          {children}
        </div>
      </CardContent>
    </Card>
  );
};

export default AnnouncementInfo;
