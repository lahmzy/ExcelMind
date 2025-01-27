
import Header from "@/components/admin/Header";
import Sidebar from "@/components/admin/Sidebar";
import React, { PropsWithChildren } from "react";

const AdminDashboardLayout = ({ children }: PropsWithChildren) => {

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="relative flex flex-1 overflow-y-hidden">
        <aside className="hidden shrink-0 overflow-y-auto grow-0 basis-64 border-r border-[#E7E7EB] lg:block">
          <Sidebar />
        </aside>

        <div className="flex h-full flex-1 flex-col ">
          <Header />
          <main className="flex flex-1 flex-col overflow-y-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
