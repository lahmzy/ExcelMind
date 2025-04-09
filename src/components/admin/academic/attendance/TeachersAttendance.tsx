import CustomSelect from "@/components/select/CustomSelect";
import React from "react";
import { logOptions, teachersDateOption } from "./attendanceData";
import AttendancePieGuage from "./AttendancePieGuage";
import TeachersAttendanceTable from "./TeachersAttendanceTable";

const TeachersAttendance = () => {
  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect options={teachersDateOption} label="Date:" />
        <CustomSelect options={logOptions} label="Log:" />
      </header>
      <main className="pl-3 flex gap-7">
        <TeachersAttendanceTable />
        {/* <AttendancePieGuage attendee="Teachers" /> */}
      </main>
    </div>
  );
};

export default TeachersAttendance;
