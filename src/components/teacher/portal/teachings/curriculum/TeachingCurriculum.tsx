"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Curriculum, useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, formatFileSize, formatFileType } from "@/lib/utils";
import { ArrowDown, ClipboardText, DocumentUpload, Message } from "iconsax-react";
import { Loader2 } from "lucide-react";
import moment from "moment";
import dynamic from "next/dynamic";
import { Options, useQueryState } from "nuqs";
import TeachingCurriculumCreate from "./TeachingCurriculumCreate";
// import TeachingCurriculumEdit from "./TeachingCurriculumEdit";

const TeachingCurriculumEdit = dynamic(() => import("./TeachingCurriculumEdit"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader2 className="animate-spin" />
    </div>
  ),
  ssr: false,
});

const TeachingCurriculumPreview = dynamic(() => import("./TeachingCurriculumPreview"), {
  loading: () => (
    <div className="flex items-center justify-center">
      <Loader2 className="animate-spin" />
    </div>
  ),
  ssr: false,
});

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
          <TeachingCurriculumCreate>
            <Button className="flex mx-auto items-center justify-center bg-primary-blue-300 text-white h-auto px-4 py-2.5 gap-2">
              <DocumentUpload size={16} color="#FFF" /> Upload New Curriculum
            </Button>
          </TeachingCurriculumCreate>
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

function TeachingCurriculumCard({
  setActiveCurriculum,
  title,
  created_at,
  resources,
  status,
  description,
  id,
  comments,
  academicSession,
  classLevel,
  subject,
}: ICurriculumCard) {
  function generateColorFromStatus(status: string) {
    switch (status.toLowerCase()) {
      case "pending":
        return "text-warning-yellow bg-[#F8A60A33]";
      case "rejected":
        return "text-error-red bg-[#FCE8E3]";
      case "approved":
        return "text-success-green bg-[#4BB54326]";
      default:
        return "text-warning-yellow bg-[#F8A60A33]";
    }
  }
  return (
    <Card className="rounded-lg border-[0.5px] border-grey-300">
      <CardContent className="p-4 ">
        <div className="flex items-center justify-between">
          <p className="text-black text-lg font-bold">{subject?.subjectName || ""}</p>
          <Badge
            className={cn("px-2 py-1 text-success-green text-xs font-medium bg-[#4BB54326]", generateColorFromStatus(status))}
          >
            {status || ""}
          </Badge>
        </div>
        <div className="mt-6 space-y-5">
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Upload date</p>
            <p className="text-end text-xs font-medium text-black">{moment(created_at).format("YYYY-MM-DD")}</p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File type</p>
            <p className="text-end text-xs font-medium text-black">
              {resources?.[0]?.type === "LINK" ? "LINK" : formatFileType(resources?.[0]?.fileType)}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-start text-xs font-normal text-ellipsis text-grey-500">File size</p>
            <p className="text-end text-xs font-medium text-black">
              {resources?.[0]?.type === "LINK" ? "N/A" : formatFileSize(Number(resources?.[0]?.fileSize))}
            </p>
          </div>
          {status?.toLowerCase() === "approved" && (
            <div className="flex justify-between">
              <p className="text-start text-xs font-normal text-ellipsis text-grey-500">Shared with students </p>
              <p className="text-end text-xs font-medium text-black">Yes</p>
            </div>
          )}
        </div>
        <div className="flex gap-2 bg-grey-100 p-2 rounded-[5px] mt-5">
          <Message size={16} color="#302F37" />
          <div className="text-black">
            <p className="text-sm font-medium mb-1">Admin Comment</p>
            {comments && comments?.length > 0
              ? comments.map((comment, i) => (
                  <p className="text-[10px] font-medium text-grey-500" key={comment.createdAt + i}>
                    {comment.comment}
                  </p>
                ))
              : "-----------------------"}
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-3 mt-7">
          {resources?.[0]?.type !== "LINK" && (
            <TeachingCurriculumPreview title={title} description={description} url={resources?.[0]?.url || ""} />
          )}
          <Button
            onClick={() => {
              if (resources?.[0]?.url) {
                // Create an anchor element and trigger download
                const link = document.createElement("a");
                link.href = resources[0].url;
                link.download = ""; // Let browser infer filename
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }
            }}
            className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue"
          >
            <ArrowDown size={14.392} color="#094989" /> Download
          </Button>
          <TeachingCurriculumEdit
            subject={subject}
            resources={resources}
            description={description}
            id={id}
            academicSession={academicSession}
            classLevel={classLevel}
            title={title}
          />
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
              <TeachingCurriculumCreate>
                <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">Upload New Curriculum</Button>
              </TeachingCurriculumCreate>
            </div>
          </div>

          {data?.length > 0 ? (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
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
