import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowRight2, Messages, Messages1 } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import GiveFeedback from "./GiveFeedback";

const SchoolCurriculumDetails = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        {/* back button and title  */}
        <div className="flex gap-10 items-center">
          <Button className="size-[44px] bg-white p-3 rounded-full border border-grey-200 flex items-center justify-center">
            <ArrowLeft size={20} color="#292D32" />
          </Button>
          <p className="text-lg font-bold text-black">JSS1 Educational Curriculum</p>
        </div>
        {/* CTAs */}
        <div className="flex justify-end gap-5">
          <GiveFeedback />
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
              <p className="text-sm text-black font-medium">JSS 1 Educational Curriculum</p>
              <hr />
            </CardHeader>
            <CardContent className="px-4 space-y-4">
              <p className="text-xs font-medium text-grey-500">Curriculum Description</p>
              <p className="text-sm font-medium text-black">
                Detailed curriculum breakdown for Mathematics in the First Term, covering topics from Number Systems to Algebraic
                Expressions. Includes learning objectives, evaluation guide, and recommended teaching strategies.
              </p>
              <div className="">
                <p className="text-grey-500 text-xs font-medium">Uploaded By</p>
                <p className="text-sm font-medium text-black">25-06-2024</p>
              </div>
              <hr />
              <div className="">
                <p className="text-grey-500 text-xs font-medium">File Type</p>
                <p className="text-sm font-medium text-black">PDF</p>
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
                <MessageCard />
                <MessageCard />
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
              <p className="text-xs font-medium text-grey-500">Curriculum Preview</p>
              <hr />
            </CardHeader>
            <CardContent className="flex-1 ">
              <div className="border border-grey-200 rounded-[5px] h-full"></div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

function MessageCard() {
  return (
    <div className="flex items-center bg-grey-100 p-3 rounded-md">
      <div className="flex-1 ">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center">
            <div className="size-6 rounded-full min-w-6">
              <Image alt="sender image" src="/images/user.png" width={24} height={24} />
            </div>
            <p className="text-xs font-bold text-black">Jacob Jones</p>
          </div>
          <p className="text-xs font-medium text-grey-500">20-04-2025</p>
        </div>
        <p className="text-sm font-medium line-clamp-1 text-grey-500">The lesson sequence for Geometry seems a bit rushe... </p>
      </div>
      <ArrowRight2 color="#302F37" size={16} />
    </div>
  );
}
export default SchoolCurriculumDetails;
