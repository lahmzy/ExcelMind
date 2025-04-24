"use client";

import { gaugeData } from "@/components/admin/academic/attendance/attendanceData";
import GuageCard from "@/components/admin/academic/attendance/GuageCard";
import ControlledModal from "@/components/modal/ControlledModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import moment from "moment";
import Image from "next/image";
import { FC, useState } from "react";
import cameron from "../../../../../../public/images/cameronWwilliamson.png";
import concordFRules from "../../../../../../public/images/concordRules.png";
import lessonNote from "../../../../../../public/images/lessonNote.png";
import { studentsAttendane } from "../classData";
import AttendancePie from "../students/attendance/AttendancePie";
import ConfimTimeTable from "./ConfimTimeTable";
import FlagTimePeriod from "./FlagTimePeriod";
import RejectTimeTable from "./RejectTimeTable";

interface TimeTableDetailProp {
  classType: string;
  startTime: string;
  endTime: string;
  id: string;
  subjectName: string;
  // handleOpenModal: (modal: "confirmTimeTable" | "rejectTimeTable", state: boolean) => void;
}

const TimeTableDetail: FC<TimeTableDetailProp> = ({ classType, subjectName, id, startTime, endTime }) => {
  const [modals, setModals] = useState({
    confirmTimeTable: false,
    rejectTimeTable: false,
  });

  const handleOpenModal = (modal: keyof typeof modals, state: boolean) => {
    setModals((prev) => ({
      confirmTimeTable: false,
      rejectTimeTable: false,
      [modal]: state, // Ensure only the target modal is open
    }));
  };
  return (
    <>
      <div className="py-8 px-[22px]">
        <header className="flex items-center justify-between border-b border-b-grey-300 mt-6 pb-2">
          <h2 className="text-em-black font-bold text-2xl">Week 1 ({moment().format("D MMM, YYYY")} )</h2>
          <FlagTimePeriod id={id}>
            <Badge
              // onClick={() => handleOpenModal("confirmTimeTable", true)}
              className="hover:text-background bg-background border p-2 cursor-pointer rounded-lg border-primary-blue-300 text-xs text-primary-blue-300 font-medium"
            >
              Review & Respond to Timetable
            </Badge>
          </FlagTimePeriod>
        </header>
        <main className="mt-4">
          <div className="border-b border-b-grey-300 pb-2 flex flex-col gap-2 pt-4 px-2">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <Image width={48} height={48} src={cameron} alt="cameron" />
                <span>Cameron William</span>
              </div>
              <Button className="text-background bg-primary-blue-300 h-10 px-2 rounded-[8px]">Message</Button>
            </div>
            <div className="flex flex-col gap-[10px]">
              <Badge
                className={` px-2 py-[1px] max-w-[70px] rounded-[4px] font-bold text-[10px] ${classType === "Live Class" ? "text-primary-blue-300 bg-[#E7F2FD]" : "text-primary-teal-300 bg-[#E9F9FB]"}`}
              >
                {classType}
              </Badge>
              <h2 className="font-bold text-em-black text-2xl">{subjectName || ""}</h2>
              <p className={`text-primary-blue-300 font-medium text-xs`}>
                {startTime} - {endTime}
              </p>
            </div>
          </div>
          <section>
            <div className="flex items-center gap-2 px-2">
              <AttendancePie />
              <div className="overview-shadow grow background-white border w-full rounded-[10px] flex items-center justify-between px-4 py-3">
                {gaugeData.map((item, index) => (
                  <GuageCard key={index} {...item} />
                ))}
              </div>
            </div>
            <div className="flex gap-2 items-center border border-grey-300 rounded-[8px] p-2">
              <Image src={lessonNote} alt="lesson note" width={32} height={32} />
              <div className="flex flex-col gap-2">
                <span className="inline-block text-grey-500 font-medium text-xs">Lesson Notes</span>
                <p className="text-grey-500 text-base font-medium">Concord Rules 101</p>
              </div>
            </div>
            <div className="flex gap-2 items-center border border-grey-300 rounded-[8px] mt-2 p-2">
              <Image src={concordFRules} alt="lesson note" width={32} height={32} />
              <div className="flex flex-col gap-2">
                <span className="inline-block text-grey-500 font-medium text-xs">Concord Rules 101 - Assignment</span>
                <p className="text-grey-500 text-xs font-medium">
                  {" "}
                  100 pts <span className="text-success-green">OPEN</span> Due date: 08 Nov, 2025. 11:59PM
                </p>
              </div>
            </div>
          </section>
          <div className="bg-background py-4 ">
            <div className="flex justify-around bg-grey-200 rounded-t-lg py-3 items-center pb-2 ">
              <span className="inline-block text-sm text-em-black font-medium">Student</span>
              <span className="inline-block text-sm text-em-black font-medium">Status</span>
            </div>
            <div className="flex flex-col gap-4 py-4 overflow-y-scroll default-scroll border-x-grey-300 border-b border-b-grey-300 border-x">
              {studentsAttendane.map((item, index) => (
                <div key={index} className="flex justify-around">
                  <div className="flex items-center gap-4">
                    <Image src={cameron} alt="annet" width={30} height={30} />
                    <span className="text-sm font-medium text-em-black">{item.name}</span>
                  </div>
                  <Badge
                    className={`px-3 py-1 rounded-[5px] flex justify-center min-w-[83px] ${item.status === "Attended" ? "text-success-green bg-[#E4F4E3]" : item.status === "Late" ? "text-error-red bg-[#FAE4E1]" : "text-warning-yellow bg-[#FEF2DA]"}`}
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </main>
        <ControlledModal
          open={modals.confirmTimeTable}
          handleOpen={(state) => handleOpenModal("confirmTimeTable", state)}
          content={<ConfimTimeTable handleRejectOpen={() => handleOpenModal("rejectTimeTable", true)} />}
        />
        <ControlledModal
          open={modals.rejectTimeTable}
          handleOpen={(state) => handleOpenModal("rejectTimeTable", state)}
          content={<RejectTimeTable handleOpen={() => handleOpenModal("rejectTimeTable", false)} />}
        />
      </div>
    </>
  );
};

export default TimeTableDetail;
