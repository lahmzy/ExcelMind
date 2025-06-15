import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDown, ArrowLeft, Messages, Messages1 } from "iconsax-react";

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
          <Button className="flex items-center bg-white border-[0.9px] h-auto text-[10.794px] border-grey-200 p-2 text-custom-blue">
            <Messages size={14.392} color="#094989" /> Give Feedback
          </Button>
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
            <CardHeader></CardHeader>
          </Card>
        </div>
        <div className="basis-[70%]">
          <Card className="h-full flex flex-col border border-grey-200 rounded-[10px]">
            <CardHeader className="px-4 pb-0">
              <p className="text-xs font-medium text-grey-500">
                {" "}
                <Messages1 size={16} color="#302F37" /> Available Comments
              </p>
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
export default SchoolCurriculumDetails;
