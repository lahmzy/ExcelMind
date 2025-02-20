import Image from "next/image";
import React from "react";
import studentLogo from "../../../../public/studenteLogo.svg"

const StudentAuthLogo = () => {
  return (
    <div className="flex gap-2 items-center justify-center text-center">
      <Image
        src={studentLogo}
        alt="excel-mind logo"
        width={42.42}
        height={32.76}
        className="w-[36.22px] h-[28.65px] lg:w-[42.42px] lg:h-[32.76px]"
      />
      <p className="font-normal lg:text-[37px] text-[32.71px] text-[#094889] leading-[45.27px]">excel<span className="text-[#298DBF]">mind</span></p>
    </div>
  );
};

export default StudentAuthLogo;
