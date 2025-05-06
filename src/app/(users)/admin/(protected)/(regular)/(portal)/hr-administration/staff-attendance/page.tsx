"use client";

import SetupAttendance from "@/components/admin/hr-administration/staff-attendance/SetupAttendance";
import StaffAttendanceBottom from "@/components/admin/hr-administration/staff-attendance/StaffAttendanceBottom";
import StaffAttendanceTop from "@/components/admin/hr-administration/staff-attendance/StaffAttendanceTop";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import useAdminGetGetManualStaffAttendance from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetManualStaffAttendance";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { cn, formatDateLabel, formatToISOStartOfDay } from "@/lib/utils";
import useTermSession from "@/store/attendance-store";
import { format } from "date-fns";
import { Edit2 } from "iconsax-react";
import { CalendarIcon } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAdminGetStaffAttendanceConfig } from "@/hooks/graphql/queries/admin/hr-administration/staff-attendance/useAdminGetStaffAttendanceConfig";

const HrAdministrationStaffAttendance = () => {
  const [date, setDate] = useState<string | null>(new Date().toISOString());

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTerms();

  const { data: staffAttendanceList, loading } = useAdminGetGetManualStaffAttendance({
    date: formatToISOStartOfDay(date || ""),
    category: "TEACHER",
  });

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      setTerm({ termId: schoolTerm[0].id, termLabel: schoolTerm[0].name });
    }
  }, [schoolTerm, setTerm]);

   const { data: attendanceConfigData, loading:configurationLoading } = useAdminGetStaffAttendanceConfig();

  return (
    <section>
      <header className="px-12 pt-6 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold leading-8 text-em-black">Attendance</h1>
            <p className="text-[#566676] text-base font-normal leading-5">View and manage staff attendance</p>
          </div>
          <div
            className={`border border-grey-200 py-[10px] px-4 rounded-[10px] ${attendanceConfigData?.length ? "block" : "hidden"}`}
          >
            <p className="border-b border-b-grey-100 pb-2 text-sm font-medium text-grey-500 px-2">
              {formatDateLabel(date || "")}
            </p>
            <Popover >
              <PopoverTrigger className={`max-w-[227px] border-0 px-2`} asChild>
                <Button
                  variant={"outline"}
                  className={cn("min-w-[160px] justify-start text-left font-normal truncate", !date && "text-muted-foreground")}
                >
                  <CalendarIcon />
                  {date ? format(date, "yyyy-MM-dd") : <span className="max-w-[130px]">Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className={`w-auto p-0 ${loading ? "hidden" : ""}`} align="start">
                <Calendar
                  mode="single"
                  selected={date ? new Date(date) : undefined}
                  onSelect={(selectedDate) => {
                    if (selectedDate) {
                      setDate(selectedDate.toISOString());
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
        </div>
        <Link
          className={`${attendanceConfigData?.length ? "" : "hidden"}`}
          href={"/admin/attendance/attendance-configuration"}
        >
          <Button className="flex items-center gap-2 border border-grey-200 rounded-[5px] px-4 h-[39px] bg-background">
            <Edit2 size={16} color="#094989" />
            <span className="inline-block text-primary-blue-300">Attendance configuration</span>
          </Button>
        </Link>
      </header>
      <main className="px-12">
        {loading ? (
          <div className="min-h-[400px] w-full flex justify-center items-center ">Loading... staff Data</div>
        ) : attendanceConfigData?.length ? (
          <div>
            <StaffAttendanceTop />
            <StaffAttendanceBottom currentDate={date || ""} />
          </div>
        ) : (
          <SetupAttendance />
        )}
      </main>
    </section>
  );
};

export default HrAdministrationStaffAttendance;
