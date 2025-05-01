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
    <div className="min-h-screen flex flex-col relative">
      <AltStudentHeader />
      <div className="py-8 bg-grey-100 min-h-screen sm:px-16 px-3 w-full">
        {/* Desktop Cancel Button */}
        <div className="lg:absolute flex items-center gap-4 lg:left-12 left-1">
          <Image onClick={() => router.back()} src={redCancel} alt="red-cancel" className="w-11 h-11" />
          <p className="font-bold text-em-black capitalize text-center md:text-left mr-[60px] md:mr-0 w-full">{segments[1]}</p>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Layout;
