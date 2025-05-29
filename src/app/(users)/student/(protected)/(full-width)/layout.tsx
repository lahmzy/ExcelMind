"use client";

import AltStudentHeader from "@/components/admin/fullWidth/AltStudentHeader";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import React from "react";
import redCancel from "../../../../../../public/icons/red-cancel.png";
import useSubjectStore from "@/store/subject-store";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const pathname = usePathname();
  const router = useRouter();
  const {subject} = useSubjectStore()

  const segments = pathname.split("/").filter(Boolean);


  return (
    <div className="min-h-screen flex flex-col relative bg-[#F2F5F8]">
      <AltStudentHeader />
      <div className="py-8 bg-grey-100 min-h-screen sm:px-16 px-3 w-full">
        {/* Desktop Cancel Button */}
        <div className="lg:absolute flex items-center gap-4 lg:left-12 left-1">
          <Image onClick={() => router.back()} src={redCancel} alt="red-cancel" className="w-11 h-11" />
          <p className="font-bold text-em-black capitalize text-center md:text-left mr-[60px] md:mr-0 w-full">{subject?.subjectName || ""}</p>
        </div>
        {children}
        <p className={`hidden xl:block bg-gradient-to-tr from-[rgba(70,59,193,0.15)] to-[rgba(173,166,255,0.15)] w-[170px] h-[170px] rounded-full absolute top-56 left-60`}></p>
        <p className={` hidden xl:block bg-gradient-to-tr from-[rgba(70,59,193,0.15)] to-[rgba(173,166,255,0.15)] w-[170px] h-[170px] rounded-full absolute top-60 right-56`}></p>
        <p className={`hidden xl:block bg-[linear-gradient(315deg,rgba(70,59,193,0.25)_7.29%,rgba(173,166,255,0.25)_91.72%)] w-[170px] h-[170px] rounded-full absolute bottom-20 left-48`}></p>
        <p className={`${pathname.includes("solution") ? "hidden" : "xl:block"} hidden xl:block bg-[linear-gradient(315deg,rgba(70,59,193,0.25)_7.29%,rgba(173,166,255,0.25)_91.72%)] w-[170px] h-[170px] rounded-full absolute bottom-20 right-[326px]`}></p>
      </div>
    </div>
  );
};

export default Layout;
