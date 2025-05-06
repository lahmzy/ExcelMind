import CustomSelect from "@/components/select/CustomSelect";
import useAdminGetStudentSubjectAttendanceDetail from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSubjectAttendanceDetail";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";
import { getTodayDate } from "@/lib/utils";
import Image from "next/image";
import { FC, useState } from "react";
import adamson from "../../../../../public/images/johson.png";
import { logOptions } from "./attendanceData";
import ClassesInfo from "./ClassesInfo";
import DetailTable from "./DetailTable";

interface ClassAttendanceDetailProp {
  studentId: string;
  fullName: string;
}

const ClassAttendanceDetailSheet: FC<ClassAttendanceDetailProp> = ({ studentId, fullName }) => {
  const [filterOptions, setFilterOptions] = useState<{ date: string; log: string }>({
    date: getTodayDate(true),
    log: "PRESENT",
  });
  const { data: studentDetail, loading } = useAdminGetStudentSubjectAttendanceDetail({
    date: filterOptions?.date,
    studentId: studentId,
    log:
      filterOptions?.log === "ABSENT"
        ? "ABSENT"
        : filterOptions?.log === "PRESENT"
          ? "PRESENT"
          : filterOptions?.log === "LATE"
            ? "LATE"
            : undefined,
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const detailTableData = studentDetail?.data?.map((item) => {
    return {
      date: item.date,
      timeRange: item.time,
      status: item.status as "LATE" | "ABSENT" | "PRESENT",
      subject:item?.subject
    };
  });

  const { attendanceAvailableFilterDates } = useAvailableFilterDates({ dateFormat: 3 });

  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
      <header>
        <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
        <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
        <div className="flex gap-6">
          <Image src={adamson} alt="adamson" width={80} height={80} />
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-lg text-em-black">{fullName}</h2>
            <p className="text-xs font-medium text-grey-500"></p>
            <p className="text-sm font-medium text-em-black">JSS 2 - GOLD</p>
          </div>
        </div>
        <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
      </header>
      <div className="flex flex-col gap-3">
        <h2 className="font-bold text-em-black text-base">Classes</h2>
        <div className="py-3 bg-grey-100 px-2 rounded-lg flex justify-between">
          <ClassesInfo stats="Class Attendance Rate" info={`${studentDetail?.attendanceRate||0} %` || ""} />
          <ClassesInfo
            stats="Total Classes Attended"
            info={(studentDetail?.totalPresent || 0) + (studentDetail?.totalLate || 0)}
          />
          <ClassesInfo stats="Total Classes Absent" info={studentDetail?.totalAbsent || 0} />
        </div>
      </div>
      <section className="flex flex-col gap-6 mt-2">
        <header className="flex items-center gap-3">
          <CustomSelect
            options={attendanceAvailableFilterDates}
            label="Date:"
            onChange={(e) => handleFilterOptions("date", e.target.value)}
          />
          <CustomSelect options={logOptions} label="Log:" onChange={(e) => handleFilterOptions("log", e.target.value)} />
        </header>
        <main><DetailTable isLoading={loading} tableData={detailTableData || []} /></main>
      </section>
    </div>
  );
};

export default ClassAttendanceDetailSheet;
