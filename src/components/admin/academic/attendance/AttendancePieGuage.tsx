import { FC,useEffect } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import GuageCard, { GuageCardProps } from "./GuageCard";
import useTermSession from "@/store/attendance-store";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useAdminGetStudentsSchoolAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceSummary";
import { Calendar2 } from "iconsax-react";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";

interface pieGuageProps {
  attendee?: "Teachers" | "Students";
  dateRange: string
  classLevelId: string
}

const AttendancePieGauge: FC<pieGuageProps> = ({ attendee,dateRange,classLevelId}) => {

   const { term: termId, setTerm } = useTermSession();
   const { academicYear } = useCurrentAcademicSession(); 

  

  
  const { data: attendanceSummary, loading } = useAdminGetStudentsSchoolAttendanceSummary({
    academicSessionId: academicYear?.id,
    classLevelId:classLevelId ?? undefined,
    termId: termId.termId,
    dateRange:{
      startDate:dateRange,
      endDate:dateRange
    }
  });

  const data = [
    { name: "Present", value: attendee === "Students" ? attendanceSummary?.overallSummary?.totalPresent: 0, color: "#34C759" }, // Green
    { name: "Late", value: attendee === "Students" ? attendanceSummary?.overallSummary?.totalLate : 0, color: "#F8A60A" }, // Yellow
    { name: "Absent", value: attendee === "Students" ? attendanceSummary?.overallSummary?.totalAbsent : 0, color: "#DB4A35" }, // Red
  ];

  const COLORS = data.map((item) => item.color);

  const gaugeData: GuageCardProps[] = [
    {
      status: "Present",
      amount: attendee === "Students" ? attendanceSummary?.overallSummary?.totalPresent || 0 : 0,
      bgColor: "green",
    },
    // {
    //   status: "Late",
    //   amount: attendee === "Students" ? attendanceSummary?.overallSummary?.totalLate || 0 : 0,
    //   bgColor: "yellow",
    // },
    { status: "Absent", amount: attendee === "Students" ? (attendanceSummary?.overallSummary?.totalAbsent || 0 ): 0, bgColor: "red" },
  ];

  const totalAbsent = (attendanceSummary?.overallSummary?.totalAbsent?? 0)
  const totalLate = (attendanceSummary?.overallSummary?.totalLate ?? 0)
  const totalPresent=  (attendanceSummary?.overallSummary?.totalPresent?? 0)

  // Use the totalStudents directly from the API response instead of calculating it
  const totalStudents = attendanceSummary?.overallSummary?.totalStudents ?? 0

  return (
    <>
     {loading ?  <p className="min-h-[200px] flex flex-col justify-center items-center">Loading... School Attendance Summary</p> : <section className="border border-grey-100 bg-background rounded-[10px] p-6 max-h-[460px] mt-[25px]">
      {!attendanceSummary?.data.length ? (
        <main className="flex flex-col items-center justify-center min-h-[102px] min-w-[396px]">
          <div className="flex flex-col gap-2 items-center">
            <Calendar2 size={24} color="#8999A9" />
            <span className="text-base font-normal text-grey-400">No attendance Taken</span>
          </div>
        </main>
      ) : (
        <div className="relative">
          <div className="px-6">
            {/* //Semi Pie Chart */}
            <div className="w-[400px] h-[420px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    startAngle={180}
                    endAngle={0}
                    innerRadius="66%"
                    outerRadius={200}
                    dataKey="value"
                    cornerRadius={4}
                    stroke="none"
                    strokeWidth={0}
                    paddingAngle={0}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="flex flex-col gap-2 text-center absolute left-[50%] -translate-x-[50%] top-[24%]">
            <span className="inline-block text-em-black font-medium text-sm">
              {attendee === "Teachers" ? "Total Teachers" : "Total Students"}
            </span>
            <h2 className="text-em-black font-bold text-2xl">{totalStudents||0}</h2>
          </div>
          <main className="shadow-sm background-white absolute w-full top-[48%] rounded-[10px] flex items-center justify-between p-3">
            {gaugeData.map((item, index) => (
              <GuageCard key={index} {...item} />
            ))}
          </main>
          <footer className="w-full flex p-3 rounded-[10px] items-center absolute bottom-[2%] justify-center gap-8 border border-grey-100">
            <div className="flex flex-col items-center gap-2">
              <h3 className="text-em-black text-sm font-medium">Total School Days</h3>
              <span className="inline-block text-grey-500 text-xs font-normal">{attendee === "Students" ? attendanceSummary?.totalClassesInPeriod : 0}</span>
            </div>
            <hr className=" w-12 tranform translate rotate-90 text-grey-100" />
            <div className="flex flex-col items-center gap-2">
              <h3 className="text-em-black text-sm font-medium">
                {attendee === "Teachers" ? "Class Coverage" : "Attendance Rate"}
              </h3>
              <span className="inline-block text-grey-500 text-xs font-normal">
                {attendee === "Students" ? `${attendanceSummary?.overallSummary?.overallAttendanceRate}%`: ""}
              </span>
            </div>
          </footer>
        </div>
      )}
    </section>}
    </>
  );
};

export default AttendancePieGauge;
