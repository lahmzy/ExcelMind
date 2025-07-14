import { Button } from "@/components/ui/button";
import { CurriculumData } from "@/hooks/graphql/queries/student/useStudentClassCurriculum";
import { Link2, ReceiveSquare } from "iconsax-react";
import Image from "next/image";

const File = ({ subject, resources, title }: CurriculumData) => {
  return (
    <div className="flex justify-between items-center px-2 py-4 border border-grey-300 rounded-lg shadow-md shadow-[#4545451F]">
      <div className="flex gap-2 items-center">
        {resources?.[0]?.type === "LINK" ? (
          <Link2 size={24} color="#566676" />
        ) : (
          <Image src="/icons/pdf-icon.svg" alt="pdf icon" width={24} height={24} />
        )}
        <div>
          <p className="mb-1 text-sm font-medium text-black leading-normal">{subject?.subjectName || title || ""}</p>
          <p className="text-grey-400 text-[10px] font-medium leading-normal">{`${resources?.[0]?.fileSize || ""} . ${resources?.[0]?.fileType || ""}`}</p>
        </div>
      </div>
      <Button
        variant="ghost"
        onClick={() => {
          if (resources?.[0]?.type === "LINK") {
            window.open(resources?.[0]?.url, "_blank", "noopener,noreferrer");
            return;
          }
          const url = resources?.[0]?.url;
          if (!url) return;
          const link = document.createElement("a");
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.download = "";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }}
      >
        <ReceiveSquare size={24} color="#566676" />
      </Button>
    </div>
  );
};

export default File;
