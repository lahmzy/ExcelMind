import { Progress } from "@/components/ui/progress";
import { X } from "lucide-react";
import Image from "next/image";
import React from "react";

const formatFileSize = (size: number) => {
  if (size >= 1024 * 1024) {
    return (size / (1024 * 1024)).toFixed(2) + "MB";
  } else if (size >= 1024) {
    return (size / 1024).toFixed(2) + "KB";
  } else {
    return size + "B";
  }
};

interface Props {
  progress: number;
  fileName: string;
  fileSize: number;
  setFileInfo: React.Dispatch<React.SetStateAction<FileInfo|null>>
}

const UploadProgress = ({ progress, setFileInfo, fileName, fileSize }: Props) => {
  return (
    <div className="border border-grey-200 rounded-[10px] py-3 px-4">
      <div className="flex justify-between mb-4">
        <div className="flex items-center gap-4">
          <Image src="/icons/excel.svg" alt="excel icon" width={32} height={32} className="size-8" />
          <div className="">
            <p className="font-semibold mb-1 text-sm text-[#000]">{fileName}</p>
            <p>{formatFileSize(fileSize)}</p>
          </div>
        </div>
        <X size={10} onClick={() => setFileInfo(null)} color="#506375" />
      </div>
      {progress < 100 && (
        <div className="">
          <Progress className="h-2 bg-grey-200" value={33} />
          <div className="text-end mt-1">
            <p className="text-[10px] font-semibold text-grey-500">33%</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default UploadProgress;
