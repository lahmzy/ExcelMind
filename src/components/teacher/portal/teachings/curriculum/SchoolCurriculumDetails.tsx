import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Curriculum, useTeacherCurriculum } from "@/hooks/graphql/queries/teacher/useTeacherCurriculum";
import { formatFileType } from "@/lib/utils";
import { RPConfig, RPDefaultLayout, RPPages, RPProvider } from "@pdf-viewer/react";
import { ArrowDown, ArrowLeft, ArrowRight2, Messages1 } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import { Options } from "nuqs";
import GiveFeedback from "./GiveFeedback";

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
            <GiveFeedback {...value} />
          ) : null}
          <Button className="bg-primary-blue-300 text-white p-2 h-auto text-[10.794px]">
            <ArrowDown size={14.392} color="#FFF" /> Download
          </Button>
        </div>
      </div>
      <div className="flex gap-6">
        <div className="basis-[30%] space-y-6">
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
                <p className="text-sm font-medium text-black">{formatFileType(value?.resources?.[0]?.fileType || "")}</p>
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
                {value?.comments?.map((item, i) => <MessageCard key={i} {...item} />)}
                <div className="flex justify-end">
                  <Link href="/teacher/dashboard" className="text-primary-blue-300 text-xs font-medium">
                    View all comments
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="basis-[70%]">
          <Card className="h-full flex flex-col border border-grey-200 rounded-[10px]">
            <CardHeader className="px-4 pb-0">
              <p className="text-lg font-bold text-black">Curriculum Preview</p>
            </CardHeader>
            <CardContent className="flex-1 ">
              <div className="border border-grey-200 rounded-[5px] h-full">
                <RPConfig>
                  <RPProvider src={value?.resources?.[0]?.url || ""}>
                    <RPDefaultLayout className="h-full max-h-[70vh]">
                      <RPPages />
                    </RPDefaultLayout>
                  </RPProvider>
                </RPConfig>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

function MessageCard({ comment, user, createdAt }: Curriculum["comments"][0]) {
  return (
    <div className="flex items-center bg-grey-100 p-3 rounded-md">
      <div className="flex-1 ">
        <div className="flex items-center justify-between mb-2">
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
      <ArrowRight2 color="#302F37" size={16} />
    </div>
  );
}
export default SchoolCurriculumDetails;
