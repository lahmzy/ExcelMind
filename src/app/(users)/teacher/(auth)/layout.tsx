import Footnote from "@/components/teacher/auth/Footnote";
import Logo from "@/components/teacher/auth/Logo";
import Image from "next/image";
import React, { PropsWithChildren } from "react";

const layout = ({ children }: PropsWithChildren) => {
  return (
    <div className="flex h-screen">
      <div className="hidden h-full lg:block flex-1 lg:basis-[45%] px-12 py-14">
        <div className="relative h-full">
          <Image alt="classroom" src="/images/classroom.webp" fill className="object-cover rounded-[23px]" />
        </div>
      </div>
      <div className="basis-full flex-1 lg:basis-[55%] bg-white pt-[125.89px] lg:pt-[157.28px]">
        <div className="max-w-[539px] pt-6 mx-auto px-4 ">
          <div className="mb-4">
            <Logo />
          </div>
          <div className="mb-[87.63px] pb-12">{children}</div>
          <div className="lg:hidden">
            <Footnote />
          </div>
        </div>
      </div>
    </div>
  );
};

export default layout;
