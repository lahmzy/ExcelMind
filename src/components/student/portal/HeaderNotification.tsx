import { useAnnouncements } from "@/hooks/graphql/queries/student/useAnnouncements";
import { Notification } from "iconsax-react";
import Link from "next/link";
import React from "react";

const HeaderNotification = () => {
  const { data } = useAnnouncements();
  return (
    <Link
      href="/student/notifications"
      className="relative flex items-center justify-center w-10 h-10 border rounded-full cursor-pointer border-grey-200"
    >
      <Notification size={20} color="#000" />
      {data && data.length > 0 && (
        <span className="absolute top-1 right-1 flex items-center justify-center w-4 h-4 text-xs text-white bg-red-500 rounded-full">
          {data.length || 0}
        </span>
      )}
    </Link>
  );
};

export default HeaderNotification;
