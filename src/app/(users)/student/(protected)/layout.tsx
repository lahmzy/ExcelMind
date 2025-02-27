import Header from "@/components/student/portal/Header";
import StudentSidebar from "@/components/student/Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import React, { PropsWithChildren, Suspense } from "react";

const Layout = ({ children }: PropsWithChildren) => {
  return (
    <SidebarProvider>
      <StudentSidebar />
      <SidebarInset className="overflow-x-hidden">
        <Header />
        <main className="flex flex-1 flex-col overflow-y-auto px-12 py-[38px] bg-grey-100">
          {/* <DashboardNotifications /> */}
          <Suspense>{children}</Suspense>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default Layout;
