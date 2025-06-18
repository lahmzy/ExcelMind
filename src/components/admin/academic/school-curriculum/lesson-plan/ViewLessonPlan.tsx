import { Button } from "@/components/ui/button";
import { AttachSquare, Book, Calendar, DocumentDownload, User } from "iconsax-react";
import Image from "next/image";
import { FC } from "react";
import jacob from "../../../../../../public/images/jacobJones.png";

interface ViewCurriculumProps {
  curriculumSubject: string;
  curriculumDescription: string;
  avatarUrl: string;
  uploadDate: string;
  fileSize?: string;
  teacherName: string;
}

const ViewLessonPlan: FC<ViewCurriculumProps> = ({
  curriculumSubject,
  curriculumDescription,
  avatarUrl,
  fileSize,
  teacherName,
  uploadDate,
}) => {
  return (
    <div className="flex flex-col gap-6 rounded-[10px] px-6 py-8 overflow-scroll default-scroll">
      <header className="class flex flex-col gap-2 border-b border-b-[#DBE5F0] pb-4 ">
        <h1 className="font-bold text-2xl text-em-black">{curriculumSubject}</h1>
        <div className="flex justify-between">
          <p className="flex items-center gap-2 text-sm font-normal text-grey-500">
            <Book size={16} color="#566676" />
            <span className="inline-block">{curriculumDescription}</span>
          </p>
          <div className="flex items-center gap-2 text-sm font-normal text-grey-500">
            <p className="flex gap-1 items-center">
              <User size={16} color="#566676" />
              <span className="inline-block">Uploaded By</span>
            </p>
            <p className="flex items-center gap-1">
              <Image src={avatarUrl || jacob} alt={"student name"} width={24} height={24} className="rounded-full size-6" />
              <span className="font-bold text-em-black text-sm inline-block">{teacherName}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm font-normal text-grey-500">
            <p className="flex gap-1 items-center">
              <Calendar size={16} color="#566676" />
              <span className="inline-block">Uploaded On</span>
            </p>
            <span>{uploadDate}</span>
          </div>
        </div>
      </header>
      <main className="px-6 py-8 rounded-[10px] bg-[#F2F5F8] flex flex-col gap-4 overflow-scroll default-scroll">
        <header className="flex items-center justify-between">
          <h2 className="text-em-black font-bold text-lg">Lesson Plan Preview</h2>
          <div className="flex items-center gap-4">
            <p className="text-sm text-[#6B7280] font-normal">File Size:{fileSize}</p>
            <a className="rounded-[5px] flex gap-1 items-center border border-grey-200 p-2">
              <DocumentDownload size={16} color="#094989" />
              <span className="text-[#094989] font-medium text-[10.79px]">Download file</span>
            </a>
          </div>
        </header>
        <article className=" min-h-[200px] w-full overflow-y-scroll default-scroll bg-background"></article>
      </main>

      <footer className="flex flex-col gap-2 mt-4 bg-[#FBFCFE] ">
        <h3 className="text-grey-500 text-base font-medium">Add a feedback</h3>
        <div className="border border-grey-300 px-4 py-3 h-[88px] flex flex-col justify-between rounded-[10px]">
          <input placeholder="Send a feedback on Curriculum" className="inline-block w-full outline-none border-none" />
          <p className="flex justify-end">
            <AttachSquare color="#107FEF" size={20} />
          </p>
        </div>
        <Button className="ml-auto mt-2  bg-primary-blue-300 self-end">Send Feedback</Button>
      </footer>
    </div>
  );
};

export default ViewLessonPlan;
