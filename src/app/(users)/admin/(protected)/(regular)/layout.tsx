"use client";

import AltHeader from "@/components/admin/AltHeader";
import Header from "@/components/admin/Header";
import Sidebar from "@/components/admin/Sidebar";
import { ALT_LAYOUT_CONFIG } from "@/lib/data";
import { usePathname } from "next/navigation";
import React, { PropsWithChildren, Suspense } from "react";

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
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="relative flex flex-1 overflow-y-hidden">
        <aside className="hidden shrink-0 overflow-y-auto grow-0 basis-64 border-r border-[#E7E7EB] lg:block">
          <Sidebar />
        </aside>

        <div className="flex h-full flex-1 flex-col">
          <Header />
          <main className="flex flex-1 flex-col overflow-y-auto">
            <Suspense fallback={<p>Loading...</p>}>{children}</Suspense>
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
