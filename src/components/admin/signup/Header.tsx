import Image from "next/image";
import React from "react";

const Header = () => {
  return (
    <div className="flex justify-between gap-6 items-center flex-wrap">
      <Image
        src="/logo.svg"
        alt="excel-mind logo"
        width={158}
        height={28.38}
        className="w-[95px] h-[18.57px] lg:w-[158.8px] lg:h-[30.89px]"
      />
      <div className="font-medium text-center text-xs md:text-sm bg-accent-yellow-100 w-[106px] text-accent-yellow-300 rounded-[100px] px-3 lg:px-[14px] py-1 lg:py-2">
        FOR ADMIN
      </div>
    </div>
  );
};

export default Header;
