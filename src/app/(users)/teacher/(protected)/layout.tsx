import DashboardNotifications from "@/components/teacher/TeacherDashboardNotifications";
import Header from "@/components/teacher/portal/Header";
import Main from "@/components/teacher/portal/Main";
import TeacherSidebar from "@/components/teacher/sidebar/Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { VirtualClassProvider } from "@/provider/VirtualClassProvider";
import { Metadata } from "next";
import React, { PropsWithChildren, Suspense } from "react";

export const metadata: Metadata = {
  title: "Excelmind | Teacher",
  description: "Excelmind LMS Platform",
};

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <VirtualClassProvider>
      <SidebarProvider>
        <TeacherSidebar />
        <SidebarInset>
          <Header />
          <Main>
            {children}
          </Main>
          {/* <main className="flex flex-1 flex-col overflow-y-auto px-12 py-[38px] bg-grey-100">
            <DashboardNotifications />
            <Suspense fallback={<p>Loading...</p>}>{children}</Suspense>
          </main> */}
        </SidebarInset>
      </SidebarProvider>
    </VirtualClassProvider>
  );
};

export default Layout;
