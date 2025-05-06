import NotificationTabs from "@/components/student/portal/notifications/NotificationTabs";
import { ArrowLeft2 } from "iconsax-react";
import Link from "next/link";

const page = () => {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-6">
        <div className="">
          <Link
            href="/student/dashboard"
            className="flex items-center size-8 justify-center gap-2 border border-[#D9D8DE] rounded-full bg-[#fff]"
          >
            <ArrowLeft2 size={16} color="#302F37" />
          </Link>
        </div>
        <div className="space-y-2">
          <h1 className="font-bold text-2xl text-black tracking-[0%]">Notification</h1>
          <p className="text-base text-grey-500 tracking-grey-500">Here are all your notifications that needs your attention</p>
        </div>
      </div>
      <NotificationTabs />
    </div>
  );
};

export default page;
