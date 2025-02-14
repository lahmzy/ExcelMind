import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Add, Bill, Record, VolumeMute } from "iconsax-react";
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
        <Record size={8} color="#F29E0D" />
        <div className="space-y-[2px]">
          <p className="font-medium text-sm text-grey-500">Upcoming Salary Date</p>
          <p className="font-medium text-base text-black">Jan 28, 2025</p>
        </div>
      </div>
    </div>
  );
}

const PayrollSummary = () => {
  const isEmpty = false;
  return (
    <Card>
      <CardHeader className="space-y-3">
        <div className="flex flex-row justify-between items-center">
          <div className="flex w-fit gap-4 items-center">
            <Bill size={24} color="#F29E0D" />
            <CardTitle className="tracking-[0%] text-lg text-black font-bold">Payroll Summary</CardTitle>
          </div>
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

export default PayrollSummary;
