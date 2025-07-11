"use client";

import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAdminGetStudentsSchoolAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceSummary";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { cn } from "@/lib/utils"; // or wherever your `cn`/classnames helper lives
import useTermSession from "@/store/attendance-store";
import { format, parseISO } from "date-fns";
import { ArrowRight, Calendar2 } from "iconsax-react";
import { CalendarIcon } from "lucide-react";
import Link from "next/link";
import { useState,useEffect } from "react";
import DashboardPieGauge from "./DashboardPieGuage";
import useUserInfo from "@/hooks/useUserInfo";
import { useCurrentUser } from "@/hooks/graphql/queries/useCurrenUser";
import useTeacherGetAssessmentSettings from "@/hooks/graphql/queries/teacher/useTeacherGetAssessmentSettings";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";

function EmptyList() {
  return (
    <div className="p-3 flex flex-col justify-center items-center">
      <Calendar2 size={24} color="#8999A9" />
      <p className="text-grey-400">No Attendance Taken Yet</p>
    </div>
  );
}

const Attendance = () => {
  // 1) Setup two dates, defaulting to today
  const today = new Date();
  const todayStr = format(today, "yyyy-MM-dd");

  const [teacherDate, setTeacherDate] = useState<string>(todayStr);
  const [studentDate, setStudentDate] = useState<string>(todayStr);

  // 2) Two popover open states
  const [teacherCalOpen, setTeacherCalOpen] = useState(false);
  const [studentCalOpen, setStudentCalOpen] = useState(false);

  // 3) Helper to render button label
  const renderLabel = (dateStr: string) => (dateStr === todayStr ? "Today" : format(parseISO(dateStr), "yyyy-MM-dd"));

  const { term: termId, setTerm } = useTermSession();

  const { terms:schoolTerm } = useTerms();
  const { academicYear } = useCurrentAcademicSession();



  // const { data: attendanceSummary, loading } = useAdminGetStudentsSchoolAttendanceSummary({
  //   academicSessionId: academicYear?.id,
  //   termId: termId.termId,
  //   dateRange: {
  //     startDate: studentDate,
  //     endDate: studentDate,
  //   },
  // });




  const data = [
    {
      label: "School Attendance",
      value: "junior",
    },
    {
      label: "Class Attendance",
      value: "senior",
    },
  ];

  const [value, setValue] = useState("junior");


   useEffect(() => {
      if (schoolTerm && schoolTerm.length > 0) {
        const currentTerm = schoolTerm.find((term) => term.isActive);
  
        console.log(currentTerm);
        if (currentTerm) {
          setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
        }
      }
    }, [schoolTerm, setTerm]);
  

  return (
    <Card className="pt-4">
      <CardHeader className="flex flex-row justify-end pb-[34px]">
        <CustomRadio data={data} value={value} setValue={setValue} />
      </CardHeader>
      <CardContent className="space-y-8">
        {/* Teachers Attendance */}
        <div>
          <div className="flex justify-between items-center gap-3 mb-3">
            <p className="font-bold text-sm text-black">Teachers Attendance</p>

            <Popover open={teacherCalOpen} onOpenChange={setTeacherCalOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "min-w-[160px] justify-start text-left text-grey-400 font-normal truncate border-0",
                    !teacherDate && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon color="#8999A9" className="mr-2" />
                  {renderLabel(teacherDate)}
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={parseISO(teacherDate)}
                  onSelect={(d) => {
                    if (d) {
                      setTeacherDate(format(d, "yyyy-MM-dd"));
                      setTeacherCalOpen(false);
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <hr />
          <div className="mt-3">
            <DashboardPieGauge present={12} absent={3} total={15} attendee="Teachers" />
          </div>
        </div>

        {/* Students Attendance */}
        <div>
          <div className="flex justify-between items-center gap-3 mb-3">
            <p className="font-bold text-sm text-black">Students Attendance</p>

            <Popover open={studentCalOpen} onOpenChange={setStudentCalOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "min-w-[160px] justify-start text-left font-normal text-grey-400 truncate border-0",
                    !studentDate && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon color="#8999A9" className="mr-2" />
                  {renderLabel(studentDate)}
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={parseISO(studentDate)}
                  onSelect={(d) => {
                    if (d) {
                      setStudentDate(format(d, "yyyy-MM-dd"));
                      setStudentCalOpen(false);
                    }
                  }}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </div>
          <hr />
          <div className="mt-3">
            <DashboardPieGauge present={10} absent={5} total={15} attendee="Students" />
          </div>
        </div>

        {/* Navigation Arrow */}
        <div className="flex justify-end">
          <Link href="/admin/dashboard" className="rounded-full size-8 bg-primary-blue-100 flex items-center justify-center">
            <ArrowRight size={16} color="#107FEF" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};

export default Attendance;
