import CustomSelect from "@/components/select/CustomSelect";
import Image from "next/image";
import React, { FC } from "react";
import adamson from "../../../../../public/images/johson.png";
import {
  classInfoData,
  dateOptions,
  gaugeData,
  logOptions,
  schoolTableDetail,
} from "./attendanceData";
import AttendanceDetailPieGauge from "./AttendanceDetailPieGuage";
import ClassesInfo from "./ClassesInfo";
import DetailTable from "./DetailTable";
import GuageCard from "./GuageCard";
import TeachersClasses from "./TeachersClasses";
import SchoolDetailTable from "./SchoolDetailTable";

interface DetailSheetProps {
  attendee?: "Students" | "Teachers";
}

const DetailSheet: FC<DetailSheetProps> = ({ attendee }) => {
  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
      <header>
        <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
        <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
        <div className="flex gap-6">
          <Image src={adamson} alt="adamson" width={80} height={80} />
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-lg text-em-black">Joshua Adamson</h2>
            <p className="text-xs font-medium text-grey-500">
              1234567891 BD
            </p>
            <p className="text-sm font-medium text-em-black">JSS 2 - GOLD</p>
          </div>
        </div>
        <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
      </header>
      <main className="flex gap-6 items-center">
        <AttendanceDetailPieGauge attendee={attendee} />
        <div className="shadow-sm background-white w-full rounded-[10px] flex items-center justify-between p-3">
          {gaugeData.map((item, index) => (
            <GuageCard key={index} {...item} />
          ))}
        </div>
      </main>
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-em-black text-base">Classes</h2>
        <div className="py-3 bg-grey-100 px-2 rounded-lg flex justify-between">
          {classInfoData.map((item, index) => (
            <ClassesInfo key={index} stats={item.stats} info={item.info} />
          ))}
        </div>
      </div>
      <section className="flex flex-col gap-6 mt-2">
        <header className="flex items-center gap-3">
          <CustomSelect options={dateOptions} label="Date:" />
          <CustomSelect options={logOptions} label="Log:" />
        </header>
        <main>
          <SchoolDetailTable tableData={schoolTableDetail} />
        </main>
      </section>
    </div>
  );
};

export default DetailSheet;
