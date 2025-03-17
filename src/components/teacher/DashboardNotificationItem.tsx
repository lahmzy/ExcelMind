import { MARK_ONE_AS_READ } from "@/hooks/graphql/mutations/students/auth/mutation";
import { GET_STUDENT_ANNOUNCEMENT } from "@/hooks/graphql/queries/student/useAnnouncements";
import { cn } from "@/lib/utils";
import { useMutation } from "@apollo/client";
import { CloseCircle } from "iconsax-react";
import Link from "next/link";
import React from "react";
import { toast } from "sonner";
import { Button } from "../ui/button";

const DashboardNotificationItem = ({
  type,
  title,
  link,
  linkText,
  id,
}: {
  title: string;
  type: "danger" | "success" | "warning";
  link?: string[];
  linkText?: string;
  id: string;
}) => {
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

  const [markOneAsRead] = useMutation(MARK_ONE_AS_READ, {
    onCompleted: (data) => {
      if (data?.student_markAnnouncementAsRead.status === "error") {
        toast.error(data.student_markAnnouncementAsRead.message || "An error occurred while performing the operation");
        return;
      }
      if (data?.student_markAnnouncementAsRead.status === "success") {
        // toast.success(data.student_markAnnouncementAsRead.message || "Announcement marked as read successfully");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to mark announcement as read");
    },
    refetchQueries: [{ query: GET_STUDENT_ANNOUNCEMENT }],
    variables: { announcementId: id },
  });

  function markAsRead() {
    markOneAsRead();
  }
  return (
    <div className={cn("py-[10.5px] px-4 text-sm tracking-[0%] leading-[18.9px] flex gap-1", generateNotificationColor(type))}>
      <p>{title}</p>
      <Link className="font-bold text-primary-blue-200 text-sm tracking-[0%]" href="/student/notifications">
        Click here to read more
      </Link>
      <Button className="ml-auto h-auto p-0" variant="link" onClick={markAsRead}>
        <CloseCircle size={24} color={generateIconColor(type)} />
      </Button>
    </div>
  );
};

export default DashboardNotificationItem;
