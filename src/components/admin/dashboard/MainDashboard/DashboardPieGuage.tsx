import { FC,useEffect } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import useTermSession from "@/store/attendance-store";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useAdminGetStudentsSchoolAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceSummary";
import { Calendar2 } from "iconsax-react";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import GuageCard,{GuageCardProps} from "../../academic/attendance/GuageCard";

interface pieGuageProps {
  dateRange?: string
  present:number
  absent:number
  attendee:"Teachers" | "Students"
  total:number
}

const DashboardPieGauge: FC<pieGuageProps> = ({ dateRange,present,absent,attendee,total}) => {


  const data = [
    { name: "Present", value: present, color: "#34C759" }, // Green
    { name: "Absent", value: absent, color: "#DB4A35" }, // Red
  ];

  const COLORS = data.map((item) => item.color);

  const gaugeData: GuageCardProps[] = [
    {
      status: "Present",
      amount: present,
      bgColor: "green",
    },
    // {
    //   status: "Late",
    //   amount: attendee === "Students" ? attendanceSummary?.overallSummary?.totalLate || 0 : 0,
    //   bgColor: "yellow",
    // },
    { status: "Absent", amount: absent, bgColor: "red" },
  ];

//   const totalAbsent = (attendanceSummary?.overallSummary?.totalAbsent?? 0)
//   const totalLate = (attendanceSummary?.overallSummary?.totalLate ?? 0)
//   const totalPresent=  (attendanceSummary?.overallSummary?.totalPresent?? 0)

//   // Use the totalStudents directly from the API response instead of calculating it
//   const totalStudents = attendanceSummary?.overallSummary?.totalStudents ?? 0

  return (
    <>
     {false ?  <p className="min-h-[200px] flex flex-col justify-center items-center">Loading... School Attendance Summary</p> : <section className="border border-grey-100 bg-background rounded-[10px] p-6 max-h-[460px] mt-[25px]">
      {
        false
      ? (
        <main className="flex flex-col items-center justify-center min-h-[102px] min-w-[396px]">
          <div className="flex flex-col gap-2 items-center">
            <Calendar2 size={24} color="#8999A9" />
            <span className="text-base font-normal text-grey-400">No attendance Taken</span>
          </div>
        </main>
      ) : (
        <div className="relative  max-w-[516px] flex justify-center">
          <div className="px-6">
            {/* //Semi Pie Chart */}
            <div className="w-[400px] h-[400px]">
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
            <h2 className="text-em-black font-bold text-2xl">{total||0}</h2>
          </div>
          <main className="shadow-[0px_4px_20px_rgba(219,229,240,0.4)]  absolute w-full top-[49%] rounded-[10px] flex items-center justify-between p-3">
            {gaugeData.map((item, index) => (
              <GuageCard key={index} {...item} />
            ))}
          </main>
          
        </div>
      )}
    </section>}
    </>
  );
};

export default DashboardPieGauge;
