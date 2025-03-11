"use client";

import useTeacherNotification from "@/store/teacher-notification-store";
import DashboardNotificationItem from "./DashboardNotificationItem";

const TeacherDashboardNotifications = () => {
  const { notifications } = useTeacherNotification();

  if (notifications.length === 0) {
    return null;
  }
  return (
    <section className="space-y-6 mb-6">
      {/* {notifications.map((item, i) => (
        <DashboardNotificationItem key={i} {...item} />
      ))} */}
    </section>
  );
};

export default TeacherDashboardNotifications;
