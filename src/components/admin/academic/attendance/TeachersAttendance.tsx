import CustomSelect from "@/components/select/CustomSelect";
import React from "react";
import { logOptions, teacherLogOptions, teachersDateOption } from "./attendanceData";
import AttendancePieGuage from "./AttendancePieGuage";
import TeachersAttendanceTable from "./TeachersAttendanceTable";
import { useState } from "react";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";
import { getTodayDate } from "@/lib/utils";

const TeachersAttendance = () => {

   const [filterOptions, setFilterOptions] = useState<{ date: string;status: string }>({
      date: getTodayDate(),
      status: "TAUGHT",
    });

    const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
      setFilterOptions((prev) => ({
        ...prev,
        [name]: value,
      }));
    };

const {attendanceAvailableFilterDates} = useAvailableFilterDates({dateFormat:3})

  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect value={filterOptions?.date} options={attendanceAvailableFilterDates} label="Date:" onChange={(e) => handleFilterOptions("date", e.target.value)} />
        <CustomSelect options={teacherLogOptions} label="Log:" onChange={(e) => handleFilterOptions("status", e.target.value)}  />
      </header>
      <main className="pl-3 flex gap-7">
        <TeachersAttendanceTable filterOptions={filterOptions} />
        {/* <AttendancePieGuage attendee="Teachers" /> */}
      </main>
    </div>
  );
};

export default TeachersAttendance;
