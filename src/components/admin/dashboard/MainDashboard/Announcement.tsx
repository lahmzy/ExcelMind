import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Add, Record, VolumeMute } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <VolumeMute size={24} color="#8999A9" />
      <p className="text-grey-400">No Announcement Received Yet</p>
    </div>
  );
}

function AnnouncementCard() {
  return (
    <div className="pb-2 border-b border-grey-100">
      <div className="flex items-center gap-4">
        <Image src="/images/user.png" alt="profile" width={40} height={40} className="size-10" />
        <div className="space-y-[6px]">
          <p className="font-medium text-base text-black">Payment Reminder</p>
          <p className="font-medium text-xs text-grey-500 line-clamp-2">
            This is to remind all parents that the school resumes on the 6th of September, 2024 and you are required to pay all
            the fees on or before the 24th
          </p>
        </div>
      </div>
    </div>
  );
}

const Announcements = () => {
  const isEmpty = false;
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <VolumeMute size={24} color="#EB6449" />
            <CardTitle className="tracking-[0%] text-lg text-black font-bold">Announcements</CardTitle>
          </div>
          <Link href="/admin/dashboard" className="rounded-full size-8 bg-primary-blue-100 flex items-center justify-center">
            <Add size={20} color="#107FEF" />
          </Link>
        </div>
        <hr />
      </CardHeader>
      <CardContent>
        {isEmpty ? (
          <EmptyList />
        ) : (
          <div className="space-y-4">
            <div className="space-y-3">
              <AnnouncementCard />
            </div>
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
