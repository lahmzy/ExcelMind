import CustomSelect from "@/components/select/CustomSelect";
import Image from "next/image";
import React, { FC,useState } from "react";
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
import useAdminGetStaffSchoolAttendanceDetail from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStaffSchoolAttendanceDetail";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { getTodayDate } from "@/lib/utils";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";
import { teacherLogOptions } from "../../academic/attendance/attendanceData";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import { formatToISOStartOfDay } from "@/lib/utils";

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
  staffId: string
  currentDate: string
}

const TeacherStaffDetail:FC<TeacherStaffDetailProp> = ({staff,staffId,currentDate}) => {

     const { terms } = useTerms();
     const { term: schoolTerm } = useTermSession();
    
    
     
    
    const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);

    const [filterOptions, setFilterOptions] = useState<{ month: string; log: string }>({
         month: formatToISOStartOfDay(currentDate),
         log: "All",
      });

   

      const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
        let formattedValue = value;

  if (name === "month") {
    if (/^\d{2}-\d{4}$/.test(value)) {
      const [mm, yyyy] = value.split("-").map((n) => parseInt(n, 10));
      const d = new Date(yyyy, mm - 1, 1);
      d.setHours(0, 0, 0, 0);
      formattedValue = d.toISOString();
    }
    else if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const d = new Date(value);
      d.setHours(0, 0, 0, 0);
      formattedValue = d.toISOString();
    }
  }

  setFilterOptions((prev) => ({
    ...prev,
    [name]: formattedValue,
  }));
      };
  const { academicYear } = useCurrentAcademicSession();
  const { data: staffDetail, loading } = useAdminGetStaffSchoolAttendanceDetail({month:filterOptions?.month, termId:currentSchoolTerm?.id, staffId:staffId,academicSessionId:academicYear?.id,category: staff === "Teacher" ? "TEACHER" : "OTHER" ,log:filterOptions?.log === "ABSENT" ? "ABSENT" : filterOptions?.log === "PRESENT" ? "PRESENT" : filterOptions?.log === "LATE" ? "LATE" : undefined });

  const detailTableData = staffDetail?.records?.map((item) => {
    return {
      date: item.date,
      checkInTime: item.checkInTime,
      status: item.status as "LATE" | "ABSENT" | "TAUGHT",
    };
  });


  const { attendanceAvailableFilterDates } = useAvailableFilterDates({ dateFormat: 2,isoVal:true })
  console.log(attendanceAvailableFilterDates)
 
  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
    <header>
      <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
      <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
      <div className="flex gap-6">
        <Image src={ staffDetail?.staff?.avatarUrl||adamson} alt="adamson" width={80} height={80} />
        <div className="flex flex-col gap-1">
          <h2 className="font-bold text-lg text-em-black">{staffDetail?.staff?.fullName || ""}</h2>
          <p className="text-xs font-medium text-grey-500">{staffDetail?.staff?.email || ""}</p>
          <div className="flex gap-2 items-center mt-1">
            {staff === "Teacher" ?  staffDetail?.staff?.assignedClasses.map((item, index) => (
              <TeachersClasses key={index} subject={staffDetail?.staff?.subjects} classTaught={item.displayName || ""} />
            )) : <p className="px-2 py-1 bg-grey-100 rounded-lg text-sm font-medium text-em-black">{staffDetail?.staff?.jobRole || ""}</p>}
          </div>
        </div>
      </div>
      <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
    </header>
    <main className="flex gap-6 items-center">
      <AttendanceDetailPieGauge attendanceRate={staffDetail?.summary?.attendanceRate || 0} late={staffDetail?.summary?.totalLate || 0} present={staffDetail?.summary?.totalPresent|| 0} absent={staffDetail?.summary?.totalAbsent || 0} attendee={staff === "Teacher" ? "HrTeachers" : "HrOtherStaff"} />
      <div className="shadow-sm background-white w-full rounded-[10px] flex items-center justify-between p-3">
        <GuageCard status="Present" bgColor="green" amount={staffDetail?.summary?.totalPresent || 0} />
        <GuageCard status="Late" bgColor="yellow" amount={staffDetail?.summary?.totalLate || 0} />
        <GuageCard status="Absent" bgColor="red" amount={staffDetail?.summary?.totalAbsent || 0} />
          </div>
    </main>
    <section className="flex flex-col gap-6 mt-2">
      <header className="flex items-center gap-3">
      <CustomSelect value={filterOptions?.month} options={attendanceAvailableFilterDates} label="Date:" onChange={(e) => handleFilterOptions("month", e.target.value)} />
      <CustomSelect value={filterOptions?.log} options={teacherLogOptions} label="Log:" onChange={(e) => handleFilterOptions("log", e.target.value)} />
      </header>
      <main>
        <TeacherStaffDetailTable isLoading={loading} tableData={detailTableData || []} />
      </main>
    </section>
  </div>
  )
}

export default TeacherStaffDetail
