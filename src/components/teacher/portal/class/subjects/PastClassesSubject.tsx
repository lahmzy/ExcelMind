import GuageCard from "@/components/admin/academic/attendance/GuageCard";
import { gaugeData } from "@/components/admin/academic/attendance/attendanceData";
import Image from "next/image";
import React from "react";
import concordFRules from "../../../../../../public/images/concordRules.png";
import lessonNote from "../../../../../../public/images/lessonNote.png";
import AttendancePie from "../students/attendance/AttendancePie";
import { studentsAttendane } from "../classData";
import annet from "../../../../../../public/images/annetBlack.png"
import { Badge } from "@/components/ui/badge";

const PastClassesSubject = () => {
  return (
    <div className="bg-background">
      <header className="flex flex-col gap-4">
        <div className="flex gap-2 items-center bg-background rounded-[8px] p-2">
          <Image src={lessonNote} alt="lesson note" width={32} height={32} />
          <div className="flex flex-col gap-2">
            <span className="inline-block text-grey-500 font-medium text-xs">Lesson Notes</span>
            <p className="text-grey-500 text-base font-medium">Concord Rules 101</p>
          </div>
        </div>
        <div className="flex gap-2 items-center bg-background rounded-[8px] p-2">
          <Image src={concordFRules} alt="lesson note" width={32} height={32} />
          <div className="flex flex-col gap-2">
            <span className="inline-block text-grey-500 font-medium text-xs">Concord Rules 101 - Assignment</span>
            <p className="text-grey-500 text-xs font-medium">
              {" "}
              100 pts <span className="text-success-green">OPEN</span> Due date: 08 Nov, 2025. 11:59PM
            </p>
          </div>
        </div>
      </header>
      <main className="flex flex-col gap-4">
       <div className="flex items-center gap-2 px-2">
       <AttendancePie />
        <div className="overview-shadow grow background-white border w-full rounded-[10px] flex items-center justify-between px-4 py-3">
          {gaugeData.map((item, index) => (
            <GuageCard key={index} {...item} />
          ))}
        </div>
       </div>
        <div className="bg-background px-[22px] py-4">
          <div className="flex justify-around items-center border-b pb-2 border-b-grey-300">
            <span className="inline-block text-sm text-em-black font-medium">Student</span>
            <span className="inline-block text-sm text-em-black font-medium">Status</span>
          </div>
          <div className="flex flex-col gap-4 py-4 overflow-y-scroll default-scroll">
            {studentsAttendane.map((item,index) => (
              <div key={index} className="flex justify-around">
                <div className="flex items-center gap-4">
                  <Image src={annet} alt="annet" width={30} height={30} />
                  <span className="text-sm font-medium text-em-black">{item.name}</span>
                </div>
                <Badge className={`px-3 py-1 rounded-[5px] flex justify-center min-w-[83px] ${item.status === "Attended" ? "text-success-green bg-[#E4F4E3]" : item.status === "Late" ? "text-error-red bg-[#FAE4E1]" : "text-warning-yellow bg-[#FEF2DA]"}`}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default PastClassesSubject;
