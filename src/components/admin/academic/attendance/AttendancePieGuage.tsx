import { useAdminGetStudentsAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentsAttendanceSummary";
import { FC } from "react";
import { Cell, Legend, Pie, PieChart, ResponsiveContainer } from "recharts";
import GuageCard from "./GuageCard";
import { GuageCardProps } from "./GuageCard";

interface pieGuageProps {
  attendee?: "Teachers" | "Students";
}

const AttendancePieGauge: FC<pieGuageProps> = ({ attendee }) => {
  const { data: attendanceSummary, loading } = useAdminGetStudentsAttendanceSummary();

  const data = [
    { name: "Present", value: attendanceSummary?.data?.[0]?.totalPresent, color: "#34C759" }, // Green
    { name: "Late", value: attendanceSummary?.data?.[0]?.totalLate, color: "#F8A60A" }, // Yellow
    { name: "Absent", value: attendanceSummary?.data?.[0]?.totalAbsent, color: "#DB4A35" }, // Red
  ];

  const COLORS = data.map((item) => item.color);

  const gaugeData: GuageCardProps[] = [
    { status: "Present", amount: 100, bgColor: "green" },
    { status: "Late", amount: 15, bgColor: "yellow" },
    { status: "Absent", amount: 13, bgColor: "red" },
  ];
  

  return (
    <section className="border border-grey-100 bg-background rounded-[10px] p-6 max-h-[460px] mt-[25px]">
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
          <h2 className="text-em-black font-bold text-2xl">{attendanceSummary?.data?.[0]?.totalStudents}</h2>
        </div>
        <main className="shadow-sm background-white absolute w-full top-[48%] rounded-[10px] flex items-center justify-between p-3">
          {gaugeData.map((item, index) => (
            <GuageCard key={index} {...item} />
          ))}
        </main>
        <footer className="w-full flex p-3 rounded-[10px] items-center absolute bottom-[2%] justify-center gap-8 border border-grey-100">
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-em-black text-sm font-medium">Total Classes this period</h3>
            <span className="inline-block text-grey-500 text-xs font-normal">30</span>
          </div>
          <hr className=" w-12 tranform translate rotate-90 text-grey-100" />
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-em-black text-sm font-medium">
              {attendee === "Teachers" ? "Class Coverage" : "Attendance Rate"}
            </h3>
            <span className="inline-block text-grey-500 text-xs font-normal">{attendanceSummary?.data?.[0]?.attendanceRate}</span>
          </div>
        </footer>
      </div>
    </section>
  );
};

export default AttendancePieGauge;
