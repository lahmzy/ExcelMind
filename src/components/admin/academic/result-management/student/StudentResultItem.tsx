import { Badge } from "@/components/ui/badge";
import { ArrowRight2 } from "iconsax-react";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

interface Props {
  image: string | StaticImageData;
  studentName: string;
  studentClass: string;
  totalSubjects: string;
  overallScore: string;
  grade: string;
  remarks: string;
  link: string;
}

const StudentResultItem = ({ image, link, studentName, studentClass, totalSubjects, overallScore, grade, remarks }: Props) => {
  return (
    <div className="p-3 px-4 flex justify-between gap-6 bg-white rounded-[5px] border border-grey-100 shadow-sm max-w-[1079] w-full">
      <div className="flex items-center gap-3 border-r border-grey-200 pr-4 w-[300px]">
        <Image src="/images/user.png" alt="user" width={44} height={44} className="size-[44px] rounded-full" />
        <div className="">
          <p className="font-medium text-sm text-black tracking-[0%]">{studentName}</p>
          <p className="font-medium text-xs text-grey-500 tracking-[0%]">{studentClass}</p>
        </div>
      </div>
      <div className="border-r border-grey-200 pr-4 space-y-2">
        <p className="font-medium text-xs text-grey-500 tracking-[0%]">Subjects taken</p>
        <p className="font-sm font-medium text-black tracking-[0%]">{totalSubjects}</p>
      </div>
      <div className="border-r border-grey-200 pr-4 space-y-2">
        <p className="font-medium text-xs text-grey-500 tracking-[0%]">Overall Score</p>
        <p className="font-sm font-medium text-black tracking-[0%]">{overallScore}</p>
      </div>
      <div className="border-r border-grey-200 pr-4 space-y-2">
        <p className="font-medium text-xs text-grey-500 tracking-[0%]">Grade</p>
        <p className="font-sm font-medium text-black tracking-[0%]">{grade}</p>
      </div>
      <div className="border-r border-grey-200 pr-4 space-y-2">
        <p className="font-medium text-xs text-grey-500 tracking-[0%]">Remarks</p>
        <div>
          <Badge className="bg-[#4BB54333] hover:bg-[#4BB54333] py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%] text-[#4BB543]">
            {remarks}
          </Badge>
        </div>
      </div>
      <div className="border-r border-grey-200 pr-4 space-y-2">
        <p className="font-medium text-xs text-grey-500 tracking-[0%]">Class result status</p>
        <div>
          <Badge className="bg-[#4BB54333] hover:bg-[#4BB54333] py-1 px-3 rounded-[5px] font-medium text-xs tracking-[0%] text-[#4BB543]">
            Approved
          </Badge>
        </div>
      </div>
      <div className="flex items-center">
        <Link href={link} className="flex gap-1 items-center text-primary-blue-200 text-xs font-bold text-center tracking-[0%]">
          View result <ArrowRight2 size={12} color="#107FEF" />{" "}
        </Link>
      </div>
    </div>
  );
};

export default StudentResultItem;
