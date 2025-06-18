"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { ArrowDown, ClipboardText, Eye } from "iconsax-react";
import { Options, useQueryState } from "nuqs";
import SchoolCurriculumDetails from "./SchoolCurriculumDetails";

function EmptyState() {
  return (
    <Card>
      <CardContent>
        <div className="flex py-[158px] flex-col items-center justify-center max-w-[483px] mx-auto space-y-3">
          <ClipboardText size={60} color="#094989" />
          <p className="text-center text-lg font-bold text-black">No Curriculum Uploaded Yet!</p>
          <div className="text-center">
            <p className="text-base text-grey-500 text-center">No curriculum uploaded yet. Check back later.</p>
            <p className="text-base text-grey-500 text-center">Curriculum help teachers align their lesson plans seamlessly.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function SchoolCurriculumCard({
  setActiveCurriculum,
}: {
  setActiveCurriculum: (
    value: string | ((old: string | null) => string | null) | null,
    options?: Options,
  ) => Promise<URLSearchParams>;
}) {
  return (
    <Card className="rounded-lg border-[0.5px] border-grey-300">
      <CardContent className="p-6 ">
        <p className="text-black text-lg font-bold">JSS 1 Educational Curriculum</p>
        <p className="text-sm font-normal text-black">Curriculum for junior secondary school 1 First Term </p>
        <div className="mt-6 space-y-5">
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Uploaded By</p>
            <p className="text-end text-xs font-medium text-black">Admin</p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Upload date</p>
            <p className="text-end text-xs font-medium text-black">2023-09-02</p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File type</p>
            <p className="text-end text-xs font-medium text-black">PDF</p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File size</p>
            <p className="text-end text-xs font-medium text-black">1.8 MB</p>
          </div>
        </div>
        <div className="flex justify-end gap-5 mt-7">
          <Button
            onClick={() => setActiveCurriculum("1")}
            className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue"
          >
            <Eye size={14.392} color="#094989" /> View Details
          </Button>
          <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">
            <ArrowDown size={14.392} color="#FFF" /> Download
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const SchoolCurriculum = () => {
  const [activeCurriculum, setActiveCurriculum] = useQueryState("sc");
  const { data, isLoading } = useTeacherCurriculum();

  console.log({ schoolCurriculum: data });

  return (
    <div>
      {/* <EmptyState /> */}
      {activeCurriculum ? (
        <SchoolCurriculumDetails />
      ) : (
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          <SchoolCurriculumCard setActiveCurriculum={setActiveCurriculum} />
          <SchoolCurriculumCard setActiveCurriculum={setActiveCurriculum} />
          <SchoolCurriculumCard setActiveCurriculum={setActiveCurriculum} />
        </div>
      )}
    </div>
  );
};
export default SchoolCurriculum;
