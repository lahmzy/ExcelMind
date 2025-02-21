"use client";

import { cn } from "@/lib/utils";
import useTeacherNotification from "@/store/teacher-notification-store";
import { CloseCircle } from "iconsax-react";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";

const Notification = ({
  type,
  title,
  link,
  linkText,
  index,
}: {
  title: string;
  type: "danger" | "success" | "warning";
  link?: string;
  linkText?: string;
  index: number;
}) => {
  const { deleteNotification } = useTeacherNotification();
  function generateNotificationColor(type: string) {
    switch (type) {
      case "warning":
        return "border-l-[2px] border-warning-yellow bg-accent-yellow-100 text-black";
      case "success":
        return "border-l-[2px] border-primary-teal-300 bg-primary-teal-100 text-black";
      case "danger":
        return "border-l-[2px] border-error-red bg-accent-orange-100 text-black";
      default:
        return "";
    }
  }
  function generateIconColor(type: string) {
    switch (type) {
      case "warning":
        return "#F8A60A";
      case "success":
        return "#24B7C9";
      case "danger":
        return "#db4a35";
      default:
        return "";
    }
  }
  return (
    <div className={cn("py-[10.5px] px-4 text-sm tracking-[0%] leading-[18.9px] flex gap-1", generateNotificationColor(type))}>
      <p>{title}</p>
      {link && (
        <Link className="font-bold" href={link}>
          {linkText}
        </Link>
      )}
      <Button className="ml-auto h-auto p-0" variant="link" onClick={() => deleteNotification(index)}>
        <CloseCircle size={24} color={generateIconColor(type)} />
      </Button>
    </div>
  );
};

const DashboardNotifications = () => {
  const { notifications } = useTeacherNotification();

  if (notifications.length === 0) {
    return null;
  }
  return (
    <section className="space-y-6 mb-6">
      {notifications.map((item, i) => (
        <Notification key={i} {...item} index={i} />
      ))}
    </section>
  );
};

export default DashboardNotifications;
