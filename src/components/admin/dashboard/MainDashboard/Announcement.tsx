"use client";

import CreateAnnouncement from "@/components/shared/CreateAnnouncement";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { IAnnouncementItem, useAnnouncements } from "@/hooks/graphql/queries/useAnnouncements";
import { Add, Record, VolumeMute } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";
import TurndownService from "turndown";

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <VolumeMute size={24} color="#8999A9" />
      <p className="text-grey-400">No Announcement Received Yet</p>
    </div>
  );
}

function AnnouncementCard({ applicableClasses, content, title, author }: IAnnouncementItem) {
  const turndownService = new TurndownService();
  const description = turndownService.turndown(content || "");
  return (
    <div className="pb-2 border-b border-grey-100">
      <div className="flex items-center gap-4">
        <Image src={author.avatarUrl || "/images/user.png"} alt="profile" width={40} height={40} className="size-10" />
        <div className="space-y-[6px]">
          <p className="font-medium text-base text-black">{title || ""}</p>
          <div className="font-medium text-xs text-grey-500 line-clamp-2">
            <Markdown>{description}</Markdown>
          </div>
        </div>
      </div>
    </div>
  );
}

const Announcements = () => {
  const { data, isLoading } = useAnnouncements();
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <VolumeMute size={24} color="#EB6449" />
            <CardTitle className="tracking-[0%] text-lg text-black font-bold">Announcements</CardTitle>
          </div>
          <CreateAnnouncement>
            <Button className="rounded-full size-8 bg-primary-blue-100 flex items-center justify-center">
              <Add size={20} color="#107FEF" />
            </Button>
          </CreateAnnouncement>
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="w-full h-10" />
            <Skeleton className="w-full h-10" />
            <Skeleton className="w-full h-10" />
          </div>
        ) : data && data?.length <= 0 ? (
          <EmptyList />
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">{data?.map((item) => <AnnouncementCard key={item.id} {...item} />)}</div>
            <div className="flex justify-end">
              <Link href="/admin/dashboard" className="text-sm font-bold text-primary-blue-200">
                See all announcements
              </Link>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Announcements;
