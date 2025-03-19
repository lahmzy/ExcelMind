"use client";

import AltHeader from "@/components/admin/AltHeader";
import Header from "@/components/admin/Header";
import { default as AdminSidebar } from "@/components/admin/Sidebar";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { ALT_LAYOUT_CONFIG } from "@/lib/data";
import { usePathname } from "next/navigation";
import { PropsWithChildren, Suspense } from "react";

const AdminDashboardLayout = ({ children }: PropsWithChildren) => {
  const pathname = usePathname();

  const getBreadcrumbs = (path: string) => {
    return Object.entries(ALT_LAYOUT_CONFIG).find(([key]) => path.includes(key))?.[1];
  };

  const breadcrumbs = getBreadcrumbs(pathname);
  if (breadcrumbs) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <AltHeader breadcrumbs={breadcrumbs} />
        <div className="py-8 flex-1 bg-grey-100 h-full">{children}</div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AdminSidebar />
      <SidebarInset>
        <div className="flex h-full flex-1 flex-col">
          <Header />
          <main className="flex flex-1 flex-col overflow-y-auto">
            <Suspense fallback={<p>Loading...</p>}>{children}</Suspense>
          </main>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
};

export default AdminDashboardLayout;
