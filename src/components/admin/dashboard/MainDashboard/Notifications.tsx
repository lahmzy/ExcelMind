import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Add, Calendar, Notification, Record, VolumeLow } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
import React from "react";

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <VolumeLow size={24} color="#8999A9" />
      <p className="text-grey-400">No Notifications Received Yet</p>
    </div>
  );
}

function NotificationsCard() {
  return (
    <div className="pb-2 border-b border-grey-100">
      <div className="flex items-center gap-4">
        <Record size={6} color="#5FAEDF" />
        <div className="space-y-[6px]">
          <p className="font-medium text-base text-black">Welcome to excelmind</p>
          <p className="font-medium text-xs text-grey-500">{moment().fromNow()}</p>
        </div>
      </div>
    </div>
  );
}

const Notifications = () => {
  const isEmpty = false;
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <Notification size={24} color="#5FAEDF" />
            <CardTitle className="text-lg text-black font-bold tracking-[0%]">Notifications</CardTitle>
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
              <NotificationsCard />
            </div>
            <div className="flex justify-end">
              <Link href="/admin/dashboard" className="text-sm font-bold text-primary-blue-200">
                See all notifications
              </Link>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default Notifications;
