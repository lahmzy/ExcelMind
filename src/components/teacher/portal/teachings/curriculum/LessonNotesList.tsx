"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { LessonPlanData, useTeacherLessonPlans } from "@/hooks/graphql/queries/teacher/useTeacherLessonPlans";
import useUserInfo from "@/hooks/useUserInfo";
import { cn, formatFileSize, getOrdinalSuffix } from "@/lib/utils";
import { Calendar, CloseCircle, Document, DocumentText, Link1, Message, PresentionChart } from "iconsax-react";
import { Edit2 } from "lucide-react";
import { useState } from "react";
import LessonPlanEdit from "./LessonPlanEdit";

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

function generateIcon(fileType: string) {
  switch (fileType) {
    case "link":
      return <Link1 size={24} color="#FFF" />;
    case "ppt":
      return <PresentionChart size={24} color="#FFF" />;
    case "docx":
      return <Document size={24} color="#FFF" />;
    default:
      return <DocumentText size={24} color="#FFF" />;
  }
}

function generateBgColor(fileType: string) {
  switch (fileType) {
    case "link":
      return "bg-accent-orange-200";
    case "ppt":
      return "bg-warning-yellow";
    case "docx":
      return "bg-primary-blue-200";
    default:
      return "bg-primary-teal-300";
  }
}

const LessonNotesList = () => {
  const user = useUserInfo();

  const { data, isLoading } = useTeacherLessonPlans({
    teacherId: user?.userId,
  });

  return (
    <>
      {isLoading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
          <Skeleton className="h-[280px] w-full bg-white" />
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.map((item) => <LessonNoteCard key={item.id} {...item} />)}
        </div>
      )}
    </>
  );
};
export default LessonNotesList;

function LessonNoteCard({ title, term, weekNumber, class: classInfo, subject, status, ...rest }: LessonPlanData) {
  return (
    <Card className="rounded-lg border-[0.5px] border-grey-300">
      <CardContent className="p-4 ">
        <div className="flex items-center justify-between">
          <p className="text-black text-lg font-bold">{title || ""}</p>
          <Badge
            className={cn("px-2 py-1 text-success-green text-xs font-medium bg-[#4BB54326]", generateColorFromStatus(status))}
          >
            {status || ""}
          </Badge>
        </div>
        <div className="flex gap-1 text-xs font-normal text-grey-500">
          <span>{subject?.subjectName || ""}</span> • <span>{classInfo?.className || ""}</span>
        </div>
        <div className="mt-6">
          <div className="flex justify-between">
            <div className="flex-1 flex items-center gap-2">
              <Calendar size={16} color="#8999A9" />
              <p className="text-start text-xs font-normal text-ellipsis text-grey-500">
                {getOrdinalSuffix(Number(term.termName) || 1)} Term
              </p>
            </div>
            <div className="flex gap-2">
              <DocumentText size={16} color="#8999A9" />
              <p className="text-end text-xs font-medium text-black">Week {weekNumber || 1}</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-6">
          <LessonNoteDetails
            title={title}
            term={term}
            weekNumber={weekNumber}
            class={classInfo}
            subject={subject}
            status={status}
            {...rest}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function LessonNoteDetails({
  title,
  class: classInfo,
  subject,
  curriculum,
  comments,
  weekNumber,
  term,
  status,
  fileName,
  fileSize,
  fileType,
  fileUrl,
  id,
  approvalOrRejectionFeedback,
}: LessonPlanData) {
  const [open, setOpen] = useState(false);
  const attachments: any[] = [];
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="flex items-center bg-primary-blue-300 text-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 ">
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-[762px] lg:w-full">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <div className="space-y-1">
              <DialogTitle className="text-2xl font-medium text-[#1A1A1A]">Lesson Plan Details</DialogTitle>
            </div>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              <CloseCircle size={24} color="#292D32" />
            </Button>
          </div>
        </DialogHeader>
        <hr />
        <div className="">
          <p className="text-2xl font-bold text-black mb-2">{title || ""}</p>
          <div className="flex gap-1 text-xs font-normal text-grey-500 mb-4">
            <span>{subject?.subjectName || ""}</span> • <span>{classInfo?.className || ""}</span>
          </div>
          <div className="flex flex-wrap mb-6">
            <div className="flex-1">
              <p className="text-sm text-black mb-1">Term</p>
              <p className="text-black font-bold text-sm">{term?.termName}</p>
            </div>
            <div className="flex-1">
              <p className="text-sm text-black mb-1">Week</p>
              <p className="text-black font-bold text-sm">Week {weekNumber || 1}</p>
            </div>
            <div className="flex-1">
              <p>Status</p>
              <Badge
                className={cn(
                  "px-2 py-1 text-success-green text-xs rounded-[5px]  font-medium bg-[#4BB54326]",
                  generateColorFromStatus(status),
                )}
              >
                {status || ""}
              </Badge>
            </div>
          </div>
          <hr />
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-x-[10px] gap-y-6">
              {fileUrl && (
                <div className="border-[0.5px] border-grey-300 rounded-[8px] p-2 flex gap-3 bg-white">
                  <div className={cn("size-8 rounded p-1", generateBgColor(fileType))}>{generateIcon(fileType)}</div>
                  <div className="flex-1">
                    <p className="font-medium text-xs tracking-[0%] text-black">{fileName || ""}</p>
                    {!fileSize ? (
                      <p className="line-clamp-1 font-medium text-[10px] sm:max-w-[200px] text-grey-400 tracking-[0%]">
                        {fileUrl}
                      </p>
                    ) : (
                      <div className="flex items-center gap-1">
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">
                          {formatFileSize(fileSize || 0)}
                        </p>
                        <div className="size-1 rounded-full bg-[#000]"></div>
                        <p className="uppercase font-medium text-grey-400 text-[10px] tracking-[0%]">{fileType}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
            <div className="flex gap-2 bg-grey-100 p-2 rounded-[5px]">
              <Message size={16} color="#302F37" />
              <div className="text-black">
                <p className="text-sm font-medium mb-1">Admin Comment</p>
                {comments && comments?.length > 0 ? (
                  comments.map((comment, i) => (
                    <p className="text-[10px] font-medium text-grey-500" key={comment.createdAt + i}>
                      {comment.comment}
                    </p>
                  ))
                ) : (
                  <p className="text-[10px] font-medium text-grey-500">No comments available</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex justify-end mt-8">
            <LessonPlanEdit
              class={classInfo}
              title={title}
              subject={subject}
              weekNumber={weekNumber}
              term={term}
              status={status}
              curriculum={curriculum}
              fileName={fileName}
              fileSize={fileSize}
              fileType={fileType}
              fileUrl={fileUrl}
              id={id}
              approvalOrRejectionFeedback={approvalOrRejectionFeedback}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
