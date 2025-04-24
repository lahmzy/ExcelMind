"use client";

import AltStudentHeader from "@/components/admin/fullWidth/AltStudentHeader";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import redCancel from "../../../../../../public/icons/red-cancel.png";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();

  const segments = pathname.split("/").filter(Boolean);

  return (
    <div className="min-h-screen flex flex-col">
      <AltStudentHeader />
      <div className="py-8 bg-grey-100 h-full sm:px-16 px-3 relative w-full">
        <div className="absolute flex items-center gap-4 lg:left-12 left-1">
          <Image src={redCancel} alt="red-cancel" className="w-11 h-11" />
          <p className="font-bold text-em-black capitalize">{segments[1]}</p>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Layout;
