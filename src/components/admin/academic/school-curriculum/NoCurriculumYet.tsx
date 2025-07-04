import { Button } from "@/components/ui/button";
import { ClipboardText, DocumentUpload, Setting2 } from "iconsax-react";
import Link from "next/link";
import React from "react";

const NoCurriculumYet = () => {
  return (
    <div className="min-h-[469px] my-16 flex items-center justify-center  border border-grey-200 rounded-[10px]">
      <div className="max-w-[871px] mx-auto flex flex-col gap-8 items-center justify-center">
        <div className="flex flex-col items-center justify-center space-y-3 ">
          <ClipboardText size={24} color="#8999A9" />
          <p className="text-center text-lg font-bold text-black">No Curriculum Uploaded Yet!</p>
          <div className="text-center">
            <p className="text-base text-grey-500 text-center">
              No curriculum uploaded for this class yet. Upload documents, define subjects, and help teachers align their lesson
              plans seamlessly.
            </p>
          </div>
        </div>
        <Link href="/admin/academic/school-curriculum/add-curriculum">
          <Button className="flex gap-2 items-center h-[39px] px-4 bg-primary-blue-300">
            <DocumentUpload size={16} color="#fff" />
            <span className="inline-block text-background font-medium text-sm">Upload Curriculum</span>
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NoCurriculumYet;
