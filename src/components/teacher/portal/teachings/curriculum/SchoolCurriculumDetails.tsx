import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Curriculum, useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { downloadFromLink, formatFileType } from "@/lib/utils";
import { ArrowDown, ArrowLeft, ArrowRight2, Link1, Messages, Messages1 } from "iconsax-react";
import moment from "moment";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { Options } from "nuqs";
import GiveFeedback from "./GiveFeedback";

const PdfViewer = dynamic(() => import("../PdfViewer"), {
  loading: () => <div className="flex items-center justify-center">Loading PDF...</div>,
  ssr: false,
});

interface SchoolCurriculumCardProps {
  setActiveCurriculum: (
    value: string | ((old: string | null) => string | null) | null,
    options?: Options,
  ) => Promise<URLSearchParams>;
  id: string;
}

const SchoolCurriculumDetails = ({ setActiveCurriculum, id }: SchoolCurriculumCardProps) => {
  const { data, isLoading } = useTeacherCurriculum();

  const value: Curriculum | null = data?.find((item) => item.id === id) || null;
  const isFileResource = value?.resources?.find((item) => item.type === "FILE");
  const isLinkResource = value?.resources?.find((item) => item.type === "LINK");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* back button and title  */}
        <div className="flex gap-10 items-center">
          <Button
            onClick={() => setActiveCurriculum(null)}
            className="size-[44px] bg-white p-3 rounded-full border border-grey-200 flex items-center justify-center"
          >
            <ArrowLeft size={20} color="#292D32" />
          </Button>
          <p className="text-lg font-bold text-black">{value?.title || value?.subject?.subjectName || ""}</p>
        </div>
        {/* CTAs */}
        <div className="flex justify-end gap-5">
          {value && value.academicSession ? (
            <GiveFeedback {...value}>
              <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
                <Messages size={14.392} color="#094989" /> Give Feedback
              </Button>
            </GiveFeedback>
          ) : null}
          {isFileResource && (
            <Button
              onClick={() => {
                downloadFromLink(isFileResource?.url || "");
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
      </div>
      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:basis-[30%] space-y-6">
          <Card className="space-y-4">
            <CardHeader className="px-4 pb-0">
              <p className="text-xs font-medium text-grey-500">Curriculum Title</p>
              <p className="text-sm text-black font-medium">{value?.title || value?.subject?.subjectName || ""}</p>
              <hr />
            </CardHeader>
            <CardContent className="px-4 space-y-4">
              <p className="text-xs font-medium text-grey-500">Curriculum Description</p>
              <p className="text-sm font-medium text-black">{value?.description || ""}</p>
              <div className="">
                <p className="text-grey-500 text-xs font-medium">Uploaded By</p>
                <p className="text-sm font-medium text-black">{moment(value?.created_at).format("YYYY-MM-DD")}</p>
              </div>
              <hr />
              <div className="">
                <p className="text-grey-500 text-xs font-medium">File Type</p>
                <p className="text-sm font-medium text-black">
                  {isFileResource
                    ? isFileResource?.fileType
                      ? formatFileType(isFileResource?.fileType)
                      : isFileResource.url?.substring(isFileResource.url.lastIndexOf(".") + 1)
                    : isLinkResource
                      ? "LINK"
                      : "N/A"}
                </p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="px-4 pb-0">
              <div className="flex items-center">
                <Messages1 size={16} color="#302F37" />
                <p className="text-xs font-medium text-grey-500">Available Comments</p>
              </div>
              <hr />
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mt-4">
                {value?.comments?.slice(0, 2).map((item, i) => <MessageCard key={i} {...item} curriculum={value} />)}
                {value && value.comments?.length > 2 && (
                  <div className="flex justify-end">
                    <GiveFeedback {...value}>
                      <span className="text-primary-blue-300 text-xs font-medium">View all comments</span>
                    </GiveFeedback>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:basis-[70%]">
          <Card className="h-full flex flex-col border border-grey-200 rounded-[10px]">
            <CardHeader className="px-4 pb-0">
              <p className="text-lg font-bold text-black">Curriculum Preview</p>
            </CardHeader>
            <CardContent className="flex-1 ">
              <div className="border border-grey-200 rounded-[5px] h-full">
                {isFileResource?.url ? (
                  <PdfViewer url={isFileResource?.url || ""} />
                ) : (
                  <p className="text-center py-5 items-center">No preview available</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

type MessageCardProps = Curriculum["comments"][0] & {
  curriculum: Curriculum;
};
function MessageCard({ comment, user, createdAt, curriculum }: MessageCardProps) {
  return (
    <div className="flex items-center bg-grey-100 p-3 rounded-md">
      <div className="flex-1 ">
        <div className="flex flex-wrap gap-1 items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="size-6 rounded-full min-w-6">
              <Image alt="sender image" src="/images/user.png" width={24} height={24} />
            </div>
            <p className="text-xs font-bold text-black">{user?.fullName || ""}</p>
          </div>
          <p className="text-xs font-medium text-grey-500">{moment(createdAt).format("DD-MM-YYYY")}</p>
        </div>
        <p className="text-sm font-medium line-clamp-1 text-grey-500">{comment || ""} </p>
      </div>
      <GiveFeedback {...curriculum}>
        <Button variant="ghost" className="p-0 h-auto">
          <ArrowRight2 color="#302F37" size={16} />
        </Button>
      </GiveFeedback>
    </div>
  );
}
export default SchoolCurriculumDetails;
