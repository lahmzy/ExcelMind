import CustomSelect from "@/components/select/CustomSelect";
import Image from "next/image";
import React, { FC } from "react";
import adamson from "../../../../../public/images/johson.png";
import {
  attendanceDetailTableData,
  attendanceTeachersDetailTableData,
  classInfoData,
  dateOptions,
  gaugeData,
  logOptions,
  subjects,
} from "./attendanceData";
import AttendanceDetailPieGauge from "./AttendanceDetailPieGuage";
import ClassesInfo from "./ClassesInfo";
import DetailTable from "./DetailTable";
import GuageCard from "./GuageCard";
import TeachersClasses from "./TeachersClasses";
import TeacherGuageCard from "./TeacherGuageCard";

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
interface DetailSheetProps {
  attendee?: "Students" | "Teachers";
}

const TeacherDetailSheet = () => {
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
              {teachersClasses.map((item, index) => (
                <TeachersClasses key={index} subject={item.subject} classTaught={item.class} />
              ))}
            </div>
          </div>
        </div>
        <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
      </header>
      <main className="flex gap-6 items-center">
        <AttendanceDetailPieGauge attendee={"Teachers"} />
        <div className="shadow-sm background-white w-full rounded-[10px] grid grid-cols-2 gap-2 px-2 py-3">
         <TeacherGuageCard status="Total Clasess Taught" amount={40} bgColor="green" />
         <TeacherGuageCard status="Total Classes Missed" amount={12} bgColor="yellow" />
        </div>
      </main>
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-em-black text-base">Classes</h2>
        <div className="py-3 bg-grey-100 px-2 rounded-lg grid grid-cols-3">
         <ClassesInfo stats="Class Coverage Rate" info="85%" />
         <ClassesInfo stats="Classes Taught" info="85%" />
         <ClassesInfo stats="Classes Missed" info="85%" />
        </div>
      </div>
      <section className="flex flex-col gap-6 mt-2">
        <header className="flex items-center gap-3">
          <CustomSelect options={dateOptions} label="Date:" />
          <CustomSelect options={logOptions} label="Log:" />
          <CustomSelect options={subjects} label="Subject:" />
        </header>
        <main>
          <DetailTable tableData={attendanceTeachersDetailTableData} />
        </main>
      </section>
    </div>
  );
};

export default TeacherDetailSheet;
