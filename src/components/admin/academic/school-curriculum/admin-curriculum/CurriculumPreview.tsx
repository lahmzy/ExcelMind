import { CurriculumType } from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import React from "react";

interface ICurriculumSection {
  title: string;
  content: string;
}

interface ICurriculumPreviewProps {
  value: CurriculumType;
}

const CurriculumPreview: React.FC<ICurriculumPreviewProps> = ({ value }) => {
  const firstFileResource = value?.resources?.find((item) => item.type !== "LINK");
  return (
    <div className="bg-background grow px-[29px] py-8 rounded-[10px] gap-3 flex flex-col">
      <h2 className="text-xl font-semibold mb-4">Curriculum Preview</h2>
      <main className="space-y-4 p-4 h-[550px] overflow-y-scroll default-scroll border border-grey-200 rounded-[5px] w-full">
        <article className="min-h-[200px] w-full">
          {firstFileResource ? (
            <embed
              src={`https://docs.google.com/gview?url=${encodeURIComponent(firstFileResource?.url)}&embedded=true`}
              width="100%"
              height="400px"
              className="w-full min-h-[520px] border-none"
              style={{ border: "none" }}
            />
          ) : (
            <p className="text-center text-grey-500 mt-4">No preview available.</p>
          )}
        </article>
      </main>
    </div>
  );
};

export default CurriculumPreview;
