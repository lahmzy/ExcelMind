import CustomSelect from "@/components/select/CustomSelect";
import useAdminGetTeacherClassAttendanceDetails from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetTeacherClassAttendanceDetails";
import Image from "next/image";
import { FC, Fragment, useState } from "react";
import adamson from "../../../../../public/images/johson.png";
import { dateOptions, logOptions, subjects, teacherLogOptions } from "./attendanceData";
import AttendanceDetailPieGauge from "./AttendanceDetailPieGuage";
import ClassesInfo from "./ClassesInfo";
import DetailTable from "./DetailTable";
import TeacherGuageCard from "./TeacherGuageCard";
import TeachersClasses from "./TeachersClasses";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { getTodayDate } from "@/lib/utils";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";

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
  teacherId: string;
}

const TeacherDetailSheet: FC<DetailSheetProps> = ({ attendee, teacherId }) => {

  const { academicYear } = useCurrentAcademicSession();
  
    const [filterOptions, setFilterOptions] = useState<{ date: string; status: string }>({
      date: getTodayDate(),
      status: "ALL",
    });
  const { data: teacherDetail, loading } = useAdminGetTeacherClassAttendanceDetails({ date: filterOptions?.date, teacherId: teacherId,academicSessionId:academicYear?.id,status:filterOptions?.status === "MISSED" ? "MISSED" : filterOptions?.status === "TAUGHT" ? "TAUGHT" : filterOptions?.status=== "LATE" ? "LATE" : undefined });

  const detailTableData = teacherDetail?.table?.map((item) => {
    return {
      date: item.date,
      subject: item.subjectName,
      status: item.status as "LATE" | "MISSED" | "TAUGHT",
      timeRange: item.timeRange,
    };
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
 
  const { attendanceAvailableFilterDates } = useAvailableFilterDates({ dateFormat: 3 });
  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
      <header>
        <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
        <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
        <div className="flex gap-6">
          <Image src={adamson} alt="adamson" width={80} height={80} />
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-lg text-em-black">{teacherDetail?.fullName || ""}</h2>
            <p className="text-xs font-medium text-grey-500">{teacherDetail?.email || ""}</p>

            <div className="flex gap-2 items-center mt-1">
              {teacherDetail?.coverageBreakdown.map((item, index) => (
                <TeachersClasses key={index} subject={item.subjectName || ""} classTaught={item.className || ""} />
              ))}
            </div>
          </div>
        </div>
        <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
      </header>
      <main className="flex gap-6 items-center">
        <AttendanceDetailPieGauge totalClassMissed={teacherDetail?.totalMissed} totalClassTaught={teacherDetail?.totalTaught} attendee={"Teachers"} attendanceRate={teacherDetail?.overallCoverage} />
        <div style={{ boxShadow: '0px 4px 20px rgba(219, 229, 240, 0.4)' }} className="background-white w-full rounded-[10px] grid grid-cols-2 gap-2 px-2 py-3">
          <TeacherGuageCard status="Total Clasess Taught" amount={teacherDetail?.totalTaught || 0} bgColor="green" />
          <TeacherGuageCard status="Total Classes Missed" amount={teacherDetail?.totalMissed || 0} bgColor="yellow" />
        </div>
      </main>
      <div className="flex flex-col gap-3">
        {teacherDetail?.coverageBreakdown?.map((item, index) => (
          <Fragment key={index}>
            <TeachersClasses bgTransparent subject={item?.subjectName || ""} classTaught={item.className || ""} />
            <div className="py-3 bg-grey-100 px-2 rounded-lg grid grid-cols-3">
              <ClassesInfo stats="Class Coverage Rate" info={`${item?.coverageRate || 0} %`} />
              <ClassesInfo stats="Classes Taught" info={`${item?.taught || 0} %`} />
              <ClassesInfo stats="Classes Missed" info={`${item?.missed || 0} %`} />
            </div>
          </Fragment>
        ))}
      </div>
      <section className="flex flex-col gap-6 mt-2">
        <header className="flex items-center gap-3">
          <CustomSelect options={attendanceAvailableFilterDates} label="Date:" onChange={(e) => handleFilterOptions("date", e.target.value)} />
          <CustomSelect options={teacherLogOptions} label="Log:" onChange={(e) => handleFilterOptions("status", e.target.value)} />
        </header>
        <main>
          <DetailTable isLoading={loading} tableData={detailTableData || []} />
        </main>
      </section>
    </div>
  );
};

export default TeacherDetailSheet;
