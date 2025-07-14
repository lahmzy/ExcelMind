import { CurriculumType, ResourceType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { formatFileType, getFileTypeLabel } from "@/lib/utils";
import moment from "moment";
import { FC } from "react";

const AboutCurriculum: FC<CurriculumType> = ({ title, description, updated_at, fileType, resources }) => {
  const fileExist = resources?.find((item) => item.type === "FILE");
  const linkExist = resources?.find((item) => item.type === "LINK");

  return (
    <div className="bg-background px-4 py-6 rounded-[10px] max-h-[460px] flex flex-col gap-4">
      <header className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <span className="text-xs font-medium text-grey-500">Curriculum Title</span>
        <h2 className="text-em-black font-medium text-sm">{title}</h2>
      </header>
      <main className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
        <span className="text-xs font-medium text-grey-500">Curriculum Description</span>
        <p className="text-em-black font-medium text-sm max-w-[397px]">{description}</p>
      </main>
      <footer className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-2">
          <span className="text-xs font-medium text-grey-500">Uploaded Date</span>
          <p className="text-em-black font-medium text-sm">{moment(updated_at).format("YYYY-MM-DD")}</p>
        </div>
        {fileExist && (
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-grey-500">File Type</span>
            <p className="text-em-black font-medium text-sm uppercase">{formatFileType(fileType || fileExist.fileType || "")}</p>
          </div>
        )}
        {linkExist && (
          <div className="flex flex-col gap-2">
            <span className="text-xs font-medium text-grey-500">Resource Type</span>
            <p className="text-em-black font-medium text-sm uppercase">LINK</p>
          </div>
        )}
      </footer>
    </div>
  );
};

export default AboutCurriculum;
