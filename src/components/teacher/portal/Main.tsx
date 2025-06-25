"use client";

import { cn } from "@/lib/utils";
import { useLiveClassStore } from "@/store/teacher-live-class-store";
import React, { PropsWithChildren, Suspense } from "react";
import TeacherDashboardNotifications from "../TeacherDashboardNotifications";

const Main = ({ children }: PropsWithChildren) => {
  const { isVirtualClass } = useLiveClassStore();
  return (
    <main className={cn("flex flex-1 flex-col overflow-y-auto px-12 py-[38px] bg-grey-100", isVirtualClass ? "px-2" : "")}>
      <TeacherDashboardNotifications />
      <Suspense fallback={<p>Loading...</p>}>{children}</Suspense>
    </main>
  );
};

export default Main;
