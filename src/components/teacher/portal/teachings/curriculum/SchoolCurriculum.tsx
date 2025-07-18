"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Curriculum, useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { downloadFromLink, formatFileSize, formatFileType } from "@/lib/utils";
import { ArrowDown, ClipboardText, Eye, Link1 } from "iconsax-react";
import moment from "moment";
import Link from "next/link";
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

interface SchoolCurriculumCardProps extends Curriculum {
  setActiveCurriculum: (
    value: string | ((old: string | null) => string | null) | null,
    options?: Options,
  ) => Promise<URLSearchParams>;
}

function SchoolCurriculumCard({
  setActiveCurriculum,
  title,
  description,
  subject,
  createdBy,
  created_at,
  resources,

  id,
}: SchoolCurriculumCardProps) {
  const isLinkResource = resources?.find((item) => item.type === "LINK");
  const isFileResource = resources?.find((item) => item.type === "FILE");
  return (
    <Card className="rounded-lg border-[0.5px] border-grey-300">
      <CardContent className="p-6 ">
        <p className="text-black text-lg font-bold">{title || subject?.subjectName || ""}</p>
        <p className="text-sm font-normal text-black">{description || ""} </p>
        <div className="mt-6 space-y-5">
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Uploaded By</p>
            <p className="text-end text-xs font-medium text-black">
              {(createdBy?.fullName === "null null" ? "Admin" : createdBy?.fullName) || "Unknown"}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Upload date</p>
            <p className="text-end text-xs font-medium text-black">{moment(created_at).format("YYYY-MM-DD")}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File type</p>
            <p className="text-end text-xs font-medium text-black">
              {isFileResource
                ? isFileResource?.fileType
                  ? formatFileType(isFileResource?.fileType)
                  : isFileResource.url?.substring(isFileResource.url.lastIndexOf(".") + 1)
                : isLinkResource
                  ? "LINK"
                  : "N/A"}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File size</p>
            <p className="text-end text-xs font-medium text-black">
              {isFileResource ? formatFileSize(Number(isFileResource?.fileSize || 0)) : "N/A"}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-5 mt-7">
          <Button
            onClick={() => setActiveCurriculum(id)}
            className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue"
          >
            <Eye size={14.392} color="#094989" /> View Details
          </Button>
          {isFileResource && (
            <Button
              onClick={() => {
                if (isFileResource?.url) {
                  downloadFromLink(isFileResource?.url);
                }
              }}
              className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]"
            >
              <ArrowDown size={14.392} color="#FFF" /> Download
            </Button>
          )}
          {isLinkResource && (
            <Link target="_blank" href={isLinkResource?.url}>
              <Button className="bg-primary-blue-300 flex min-w-[50px] text-white p-2 h-auto text-[10.794px]">
                <Link1 size={14.392} color="#FFF" /> Open Link
              </Button>
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

const SchoolCurriculum = () => {
  const [activeCurriculum, setActiveCurriculum] = useQueryState("sc");
  const { data, isLoading } = useTeacherCurriculum();

  return (
    <div>
      {activeCurriculum ? (
        // CURRICULUM INFO
        <SchoolCurriculumDetails setActiveCurriculum={setActiveCurriculum} id={activeCurriculum} />
      ) : isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
        </div>
      ) : data?.length > 0 ? (
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {data?.map((item) => <SchoolCurriculumCard key={item.id} {...item} setActiveCurriculum={setActiveCurriculum} />)}
        </div>
      ) : (
        <EmptyState />
      )}
    </div>
  );
};
export default SchoolCurriculum;
