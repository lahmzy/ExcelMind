import CustomSelect from "@/components/select/CustomSelect";
import { useAdminGetStudentsSchoolAttendanceDetail } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceDetail";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getInitials } from "@/lib/utils";
import Image from "next/image";
import { FC, useEffect, useState } from "react";
import { studentSchoolDetailLogOptions } from "./attendanceData";
import AttendanceDetailPieGauge from "./AttendanceDetailPieGuage";
import GuageCard from "./GuageCard";
import SchoolDetailTable from "./SchoolDetailTable";

interface DetailSheetProps {
  attendee?: "Students" | "Teachers";
  studentId: string;
  fullName: string;
  avatarUrl: string;
}

const DetailSheet: FC<DetailSheetProps> = ({ attendee, fullName, studentId, avatarUrl }) => {
  const { terms } = useTerms();
  const { academicYear } = useCurrentAcademicSession();

  const { attendanceAvailableFilterDates, defaultValue } = useAvailableFilterDates({ dateFormat: 2 });

  const [filterOptions, setFilterOptions] = useState<{ date: { month: number; year: number }; log: string }>({
    date: { month: 0, year: 0 },
    log: "ALL",
  });

  const { data: studentDetail, loading } = useAdminGetStudentsSchoolAttendanceDetail({
    studentId,
    academicSessionId: academicYear?.id,
    month: filterOptions?.date?.month || 0,
    year: filterOptions?.date?.year || 0,
    log:
      filterOptions?.log === "PRESENT"
        ? "PRESENT"
        : filterOptions.log === "ABSENT"
          ? "ABSENT"
          : filterOptions?.log === "LATE"
            ? "LATE"
            : undefined,
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => {
      if (name === "date") {
        const parts = value.split("-");
        if (parts.length === 2) {
          // Parse month and year strings into numbers (base 10)
          const month = parseInt(parts[0], 10);
          const year = parseInt(parts[1], 10);
          if (!isNaN(month) && !isNaN(year)) {
            return {
              ...prev,
              date: {
                month: month,
                year: year,
              },
            };
          } else {
            console.error("Could not parse date value:", value);
            return prev;
          }
        } else {
          console.error("Invalid date format received:", value);
          return prev;
        }
      } else {
        return {
          ...prev,
          [name]: value,
        };
      }
    });
  };

  useEffect(() => {
    if (!defaultValue) return;

    const [m, y] = defaultValue.split("-").map((str) => parseInt(str, 10));
    if (!isNaN(m) && !isNaN(y)) {
      setFilterOptions((prev) => ({
        ...prev,
        date: { month: m, year: y },
      }));
    }
  }, [defaultValue]);

  return (
    <div className="bg-background px-12 flex flex-col gap-4 pt-2 pb-12">
      <header>
        <h1 className="font-bold text-em-black text-2xl">Attendance Details </h1>
        <hr className="w-[100%] border-grey-200 h-[0.1px] my-6" />
        <div className="flex gap-6">
          {avatarUrl ? (
            <Image src={avatarUrl} alt={fullName} width={80} height={80} className="rounded-full" />
          ) : (
            <div className=" w-20 h-20 rounded-full  bg-gray-200  flex items-center justify-center text-sm font-medium text-gray-600">
              {getInitials(fullName)}
            </div>
          )}
          <div className="flex flex-col gap-1">
            <h2 className="font-bold text-lg text-em-black">{fullName}</h2>
            <p className="text-xs font-medium text-grey-500"></p>
            <p className="text-sm font-medium text-em-black">JSS 2 - GOLD</p>
          </div>
        </div>
        <hr className="w-[100%] border-grey-200 h-[0.2px] mt-6" />
      </header>
      <main className="flex gap-6 items-center">
        <AttendanceDetailPieGauge
          attendanceRate={studentDetail?.attendanceRate}
          present={studentDetail?.totalPresent}
          absent={studentDetail?.totalAbsent}
          late={studentDetail?.totalLate}
          attendee={attendee}
        />
        <div className="shadow-sm background-white w-full rounded-[10px] flex items-center justify-center gap-16 p-3">
          <GuageCard bgColor="green" status="Present" amount={studentDetail?.totalPresent || 0} />
          {/* <GuageCard bgColor="yellow" status="Late" amount={studentDetail?.totalLate || 0} /> */}
          <GuageCard bgColor="red" status="Absent" amount={studentDetail?.totalAbsent || 0} />
        </div>
      </main>
      <section className="flex flex-col gap-6 mt-2">
        <header className="flex items-center gap-3">
          <CustomSelect
            options={attendanceAvailableFilterDates || []}
            label="Date:"
            onChange={(e) => handleFilterOptions("date", e.target.value)}
            value={
              // pad month to 2 digits
              `${String(filterOptions.date.month).padStart(2, "0")}-${filterOptions.date.year}`
            }
          />
          <CustomSelect
            options={studentSchoolDetailLogOptions}
            label="Log:"
            onChange={(e) => handleFilterOptions("log", e.target.value)}
          />
        </header>
        <main>
          <SchoolDetailTable isLoading={loading} filterOptions={filterOptions} tableData={studentDetail?.data || []} />
        </main>
      </section>
    </div>
  );
};

export default DetailSheet;
