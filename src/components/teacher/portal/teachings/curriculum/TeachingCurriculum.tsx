"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Curriculum, useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import useUserInfo from "@/hooks/useUserInfo";
import { ArrowDown, ClipboardText, DocumentUpload, Edit2, Eye } from "iconsax-react";
import { Options, useQueryState } from "nuqs";
import SchoolCurriculumDetails from "./SchoolCurriculumDetails";
import { default as TeachingCurriculumCreate, default as TeachingCurriculumDetails } from "./TeachingCurriculumCreate";

function EmptyState() {
  return (
    <Card>
      <CardContent>
        <div className="max-w-[483px] py-[158px] mx-auto ">
          <div className="flex flex-col items-center justify-center space-y-3 mb-8">
            <ClipboardText size={60} color="#094989" />
            <p className="text-center text-lg font-bold text-black">No Curriculum Uploaded Yet!</p>
            <div className="text-center">
              <p className="text-base text-grey-500 text-center">
                No curriculum uploaded for this class yet. Upload documents, define subjects, and help teachers align their lesson
                plans seamlessly.
              </p>
            </div>
          </div>
          <Button className="flex mx-auto items-center justify-center bg-primary-blue-300 text-white h-auto px-4 py-2.5 gap-2">
            <DocumentUpload size={16} color="#FFF" /> Upload New Curriculum
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

interface ICurriculumCard extends Curriculum {
  setActiveCurriculum: (
    value: string | ((old: string | null) => string | null) | null,
    options?: Options,
  ) => Promise<URLSearchParams>;
}

function TeachingCurriculumCard({ setActiveCurriculum,  }: ICurriculumCard) {
  return (
    <Card className="rounded-lg border-[0.5px] border-grey-300">
      <CardContent className="p-4 ">
        <div className="flex items-center justify-between">
          <p className="text-black text-lg font-bold">Mathematics</p>
          <Badge className="px-2 py-1 text-success-green text-xs font-medium bg-[#4BB54326]">Approved</Badge>
        </div>
        <div className="mt-6 space-y-5">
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
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Shared with students </p>
            <p className="text-end text-xs font-medium text-black">Yes</p>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-7">
          <Button
            onClick={() => setActiveCurriculum("1")}
            className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue"
          >
            <Eye size={14.392} color="#094989" /> Preview
          </Button>
          <Button
            onClick={() => setActiveCurriculum("1")}
            className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue"
          >
            <ArrowDown size={14.392} color="#094989" /> Download
          </Button>
          <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">
            <Edit2 size={14.392} color="#FFF" /> Edit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

const TeachingCurriculum = () => {
  const [activeCurriculum, setActiveCurriculum] = useQueryState("tc");
  const user = useUserInfo();
  const { data, isLoading } = useTeacherCurriculum({ teacherId: user?.userId });

  return (
    <div>
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
        </div>
      ) : (
        <div className="">
          <div className="flex items-center justify-between mb-6">
            {/* back button and title  */}
            <div className="flex gap-10 items-center">
              <p className="text-lg font-bold text-black">My Uploaded Curriculum</p>
            </div>
            {/* CTAs */}
            <div className="flex justify-end gap-5">
              <TeachingCurriculumCreate />
            </div>
          </div>

          {data?.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data?.map((item) => <TeachingCurriculumCard {...item} key={item.id} setActiveCurriculum={setActiveCurriculum} />)}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      )}
    </div>
  );
};
export default TeachingCurriculum;
