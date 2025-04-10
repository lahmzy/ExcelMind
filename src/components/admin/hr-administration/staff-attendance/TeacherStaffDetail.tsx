import CustomSelect from "@/components/select/CustomSelect";
import Image from "next/image";
import React, { FC } from "react";
import adamson from "../../../../../public/images/johson.png";
import { dateOptions,logOptions } from "../../academic/attendance/attendanceData";
import AttendanceDetailPieGauge from "../../academic/attendance/AttendanceDetailPieGuage";
import ClassesInfo from "../../academic/attendance/ClassesInfo";
import DetailTable from "../../academic/attendance/DetailTable";
import GuageCard from "../../academic/attendance/GuageCard";
import TeachersClasses from "../../academic/attendance/TeachersClasses";
import { gaugeData } from "../../academic/attendance/attendanceData";
import TeacherStaffDetailTable from "./TeacherStaffDetailTable";
import { attendanceRecordArray } from "./staffAttendanceData";


const teachersClasses = [
  {
    subject: "Mathematics",
    class: "JSS 2 - GOLD",
  },
  {
    subject: "Chemistry",
    class: "SS 1 - GOLD",
  },
];

interface TeacherStaffDetailProp {
  staff:"Teacher" | "Other"
}

const TeacherStaffDetail:FC<TeacherStaffDetailProp> = ({staff}) => {
  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
    <header>
      <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
      <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
      <div className="flex gap-6">
        <Image src={adamson} alt="adamson" width={80} height={80} />
        <div className="flex flex-col gap-1">
          <h2 className="font-bold text-lg text-em-black">Joshua Adamson</h2>
          <p className="text-xs font-medium text-grey-500">joshuaadamson@gmail.com</p>
          <div className="flex gap-2 items-center mt-1">
            {staff === "Teacher" ?  teachersClasses.map((item, index) => (
              <TeachersClasses key={index} subject={item.subject} classTaught={item.class} />
            )) : <p className="px-2 py-1 bg-grey-100 rounded-lg text-sm font-medium text-em-black">Secretary</p>}
          </div>
        </div>
      </div>
      <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
    </header>
    <main className="flex gap-6 items-center">
      <AttendanceDetailPieGauge attendee={staff === "Teacher" ? "HrTeachers" : "HrOtherStaff"} />
      <div className="shadow-sm background-white w-full rounded-[10px] flex items-center justify-between p-3">
          {gaugeData.map((item, index) => (
            <GuageCard key={index} {...item} />
          ))}
          </div>
    </main>
    <section className="flex flex-col gap-6 mt-2">
      <header className="flex items-center gap-3">
        <CustomSelect options={dateOptions} label="Date:" />
        <CustomSelect options={logOptions} label="Log:" />
      </header>
      <main>
        <TeacherStaffDetailTable tableData={attendanceRecordArray} />
      </main>
    </section>
  </div>
  )
}

export default TeacherStaffDetail
