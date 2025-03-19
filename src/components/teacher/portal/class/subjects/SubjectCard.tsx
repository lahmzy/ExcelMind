import SheetModal from "@/components/modal/SheetModal";
import { ArrowRight2 } from "iconsax-react";
import React, { FC } from "react";
import SubjectModal from "./SubjectModal";

export interface SubjectCardProps {
  subjectName: string;
  peopleIcon: React.ReactNode;
  profileIcon: React.ReactNode;
  teachers: string;
  studentsAmount: string;
  clipBg: string;
  bgColor: string;
}
const SubjectCard: FC<SubjectCardProps> = ({
  subjectName,
  peopleIcon,
  profileIcon,
  teachers,
  studentsAmount,
  clipBg,
  bgColor,
}) => {
  return (
    <div style={{ backgroundColor: bgColor }} className="rounded-t-lg pt-2 flex flex-col">
      <header className="flex items-center justify-between px-2">
        <h3>{subjectName}</h3>
        <div className="">
          <SheetModal side="right" className="lg:min-w-[658px]" content={<SubjectModal subjectName={subjectName} />}>
            <ArrowRight2 size={16} color="#566676" />
          </SheetModal>
        </div>
      </header>
      <main className="flex flex-col gap-2 px-2 pb-4 pt-2">
        <div className="flex items-center gap-2">
          <span>{peopleIcon}</span>
          <p className="text-xs font-normal text-em-black">{teachers}</p>
        </div>
        <div className="flex items-center gap-2">
          <span>{profileIcon}</span>
          <p className="text-xs font-normal text-em-black">{studentsAmount}</p>
        </div>
        <div className="flex justify-between items-center">
          <span className="inline-block font-medium text-xs text-emblack">Mark as Compulsory Subject</span>
          <input type="checkbox" width={16} height={16} className="rounded-sm" />
        </div>
      </main>
      <footer className="w-full h-2" style={{ backgroundColor: clipBg }}></footer>
    </div>
  );
};

export default SubjectCard;
