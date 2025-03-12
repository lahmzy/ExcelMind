import { useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";
import { cn } from "@/lib/utils";
import { Notification } from "iconsax-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

const HeaderNotification = () => {
  const { data } = useAnnouncements();
  const unreadNotifications = data?.filter((item) => !item.isRead);
  const pathname = usePathname();
  return (
    <Link
      href="/student/notifications"
      className={cn(
        "relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-grey-200",
        pathname === "/student/notifications" && "bg-[#463BC1]/30",
      )}
    >
      <Notification size={20} color="#000" />
      {unreadNotifications && unreadNotifications.length > 0 && (
        <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
          {unreadNotifications.length || 0}
        </span>
      )}
    </Link>
  );
};

export default HeaderNotification;
