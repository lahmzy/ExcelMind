"use client";

import AttendanceTable from "@/components/teacher/portal/attendance/AttendanceTable";
import { CloseCircle } from "iconsax-react";
import React, { useState } from "react";
import {format} from "date-fns"
import useClassAttendanceSummary from "@/hooks/graphql/queries/teacher/useClassAttendanceSummary";

const AttendancePage = () => {

  
  const [date, setDate] = useState<string | null>(format(new Date(), "yyyy-MM-dd"));
  const [classGrade, setClassGrade] = useState("");

  const [attendanceTaken, setAttendanceTaken] = useState(false);
  const [showNotification, setShowNotification] = useState(false)

  console.log(showNotification)
 
  const handleAttendanceTaken = (value:boolean) => {
   setAttendanceTaken(value)
   setShowNotification(value)
  }


  return (
    <section>
      <header>
        {showNotification && (
          <div className="relative flex mt-[38px] mb-6 items-center justify-between px-4 py-2 bg-[#CFE5FC]">
            <p className="text-sm text-em-black bg-[#CFE5FC] font-medium">
              Attendance has been taken today
            </p>
            <CloseCircle className="cursor-pointer" onClick={() => setShowNotification(false)} size={24} color="#298ECE" />
            <span className="block absolute bg-[#298ECE] h-full left-0 w-1"></span>
          </div>
        )}
        <h1 className="text-2xl font-bold text-em-black">Attendance</h1>
      </header>
      <AttendanceTable date={date} setDate={setDate} classGrade={classGrade} setClassGrade={setClassGrade} attendanceTaken={attendanceTaken} handleAttendanceTaken={handleAttendanceTaken} />
    </section>
  );
};

export default AttendancePage;
