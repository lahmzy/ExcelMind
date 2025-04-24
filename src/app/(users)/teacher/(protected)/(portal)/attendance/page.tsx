"use client";

import AttendanceTable from "@/components/teacher/portal/attendance/AttendanceTable";
import { CloseCircle } from "iconsax-react";
import React, { useState } from "react";

const AttendancePage = () => {
  const [attendanceTaken, setAttendanceTaken] = useState(false);

  return (
    <section>
      <header>
        {attendanceTaken && (
          <div className="relative flex mt-[38px] mb-6 items-center justify-between px-4 py-2  bg-[#CFE5FC]">
            <p className="text-sm text-em-black bg-[#CFE5FC] font-medium">
              Attendance has been taken today
            </p>
            <CloseCircle className="cursor-pointer" onClick={() => setAttendanceTaken(false)} size={24} color="#298ECE" />
            <span className="block absolute bg-[#298ECE] h-full left-0 w-1"></span>
          </div>
        )}
        <h1 className="text-2xl font-bold text-em-black">Attendance</h1>
      </header>
      <AttendanceTable attendanceTaken={attendanceTaken} handleAttendanceTaken={() => setAttendanceTaken(true)} />
    </section>
  );
};

export default AttendancePage;
