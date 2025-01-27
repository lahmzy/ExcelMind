"use client";

import Header from "@/components/admin/school-setup/Header";
import React, { PropsWithChildren } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const SchoolSetupLayout = ({ children }: PropsWithChildren) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const step = searchParams.get("step");

  if (!step) {
    router.push("/admin/dashboard");

    return <div>Loading...................</div>;
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <div className="relative flex flex-1 overflow-y-hidden">
        <div className="flex h-full flex-1 flex-col">
          <Header />

          <main className="flex flex-1 flex-col overflow-y-auto overflow-x-hidden pt-6 bg-[#F2F5F8] p-2 lg:p-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default SchoolSetupLayout;
