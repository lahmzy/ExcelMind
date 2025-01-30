"use client";

import Header from "@/components/admin/school-setup/Header";
import React, { PropsWithChildren } from "react";

const SchoolSetupLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="relative flex flex-1 overflow-y-hidden">
        <div className="flex h-full flex-1 flex-col">
          <Header />

          <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden pt-6 bg-[#F2F5F8] p-2 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
};

export default SchoolSetupLayout;
