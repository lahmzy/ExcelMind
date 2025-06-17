import { ReceiveSquare } from "iconsax-react";
import Image from "next/image";
import React from "react";

const File = () => {
  return (
    <div className="flex justify-between items-center px-2 py-4 border border-grey-300 rounded-lg shadow-md shadow-[#4545451F]">
      <div className="flex gap-2 items-center">
        <Image src="/icons/pdf-icon.svg" alt="pdf icon" width={24} height={24} />
        <div>
          <p className="mb-1 text-sm font-medium text-black leading-normal">Mathematics</p>
          <p className="text-grey-400 text-[10px] font-medium leading-normal">2MB . PDF</p>
        </div>
      </div>
      <ReceiveSquare size={24} color="#566676" />
    </div>
  );
};

export default File;
