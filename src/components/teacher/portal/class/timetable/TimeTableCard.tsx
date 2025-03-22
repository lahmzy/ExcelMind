"use client"

import ControlledModal from "@/components/modal/ControlledModal";
import SheetModal from "@/components/modal/SheetModal";
import { Badge } from "@/components/ui/badge";
import React, { FC, useState } from "react";
import ConfimTimeTable from "./ConfimTimeTable";
import RejectTimeTable from "./RejectTimeTable";
import TimeTableDetail from "./TimeTableDetail";

interface TimeTableProp {
  subjectTitle: string;
  startTime: string;
  endTime: string;
  teacher: string;
  classType: string;
}

const TimeTableCard: FC<TimeTableProp> = ({ subjectTitle, startTime, endTime, teacher, classType }) => {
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
    <div className="px-2 pt-4 pb-2 bg-background rounded-[8px]">
      <main className="flex flex-col gap-3 border-b border-b-grey-300 pb-2">
        <div className="flex flex-col gap-1">
          <Badge
            className={` px-2 py-[1px] max-w-[70px] rounded-[4px] font-bold text-[10px] ${classType === "Live Class" ? "text-primary-blue-300 bg-[#E7F2FD]" : "text-primary-teal-300 bg-[#E9F9FB]"}`}
          >
            {classType}
          </Badge>
          <h3 className="text-sm font-bold text-em-black">{subjectTitle}</h3>
        </div>
        <span className="text-grey-500 text-sm font-normal inline-block">{teacher}</span>
        <p className={`text-primary-blue-300 font-medium text-xs`}>
          {startTime} - {endTime}
        </p>
      </main>
      <footer className="flex justify-between items-center pt-1">
        <span className="inline-block text-[10px] text-em-black">Lesson note</span>
        <div>
          <SheetModal
            side="right"
            className="lg:min-w-[658px]"
            content={<TimeTableDetail endTime={endTime} startTime={startTime} classType={classType} handleOpenModal={handleOpenModal} />}
          >
            <span className="text-[10px] text-primary-blue-300 underline cursor-pointer">View</span>
          </SheetModal>
        </div>
      </footer>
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
  );
};

export default TimeTableCard;
