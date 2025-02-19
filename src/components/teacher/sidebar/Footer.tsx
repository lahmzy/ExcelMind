import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <div>
      <p className="mb-4 font-sm tracking-[0.5%] leading-[19.07px] text-black">
        For support, contact info@excelmind.org or call 08134504663
      </p>
      <Separator />
      <div className="mt-8">
        <div className="flex items-center">
          <p className="font-semibold text-[9.44px] text-black leading-[12.85px]">Powered by </p>
          <Image src="/logo-dark.svg" alt="excel mind logo" width={63.77} height={12} className="w-[63.77px] h-[12px]" />
        </div>
      </div>
    </div>
  );
};

export default Footer;
