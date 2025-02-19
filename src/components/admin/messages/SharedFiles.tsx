import { ArrowForwardSquare, Trash } from "iconsax-react";
import Image from "next/image";
import React, { FC } from "react";
import docIcon from "../../../../public/images/docIcon.png";
import jpgIcon from "../../../../public/images/jpgIcon.png";
import pdfIcon from "../../../../public/images/pdfIcon.png";

export interface SharedFilesProps {
  fileType: "zip" | "pdf" | "doc";
  desc: string;
}

const SharedFiles: FC<SharedFilesProps> = ({ fileType, desc }) => {
  return (
    <div className="px-4 py-2 border border-grey-100 rounded-[5px] flex justify-between">
      <div className="flex gap-2">
        <Image
          width={24}
          height={24}
          src={fileType === "doc" ? docIcon : fileType === "pdf" ? pdfIcon : jpgIcon}
          alt="doc icon"
          className="w-6 h-6"
        />
        <div className="flex flex-col gap-1">
          <span className="inline-block font-medium text-xs text-em-black">Reference.zip</span>
          <p className="text-grey-400 font-medium text-[10px]">{desc}</p>
        </div>
      </div>
      <div className="flex self-start gap-3">
        <ArrowForwardSquare size="16" color="#107FEF" />
        <Trash size="16" color="#DB4A35" />
      </div>
    </div>
  );
};

export default SharedFiles;
