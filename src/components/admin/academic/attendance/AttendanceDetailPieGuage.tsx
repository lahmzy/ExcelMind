import { FC } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";


interface AttendanceDetailPieGuageProps {
  attendee?: "Students" | "Teachers" | "HrTeachers" | "HrOtherStaff"
  present?: number
  absent?:number
  late?:number
  totalClassTaught?: number
  totalClassMissed?: number
  attendanceRate?:number
}


const AttendanceDetailPieGauge:FC<AttendanceDetailPieGuageProps> = ({attendee,present,late,absent,attendanceRate}) => {

  const data = [
    { name: "Present", value: present ||0 , color: "#22C55E" }, // Green
    { name: "Late", value: late||0, color: "#FACC15" }, // Yellow
    { name: "Absent", value: absent ||0, color: "#EF4444" }, // 
];

// const hrTeacher = [
//   { name: "Present", value: 100, color: "#22C55E" }, // Green
//   { name: "Late", value: 15, color: "#FACC15" }, // Yellow
//   { name: "Absent", value: 13, color: "#EF4444" }, // 
// ];

// const hrOtherStaff = [
//   { name: "Present", value: 100, color: "#22C55E" }, // Green
//   { name: "Late", value: 15, color: "#FACC15" }, // Yellow
//   { name: "Absent", value: 13, color: "#EF4444" }, // 
// ];

const teacherData = [
  { name: "Total Classes Taught", value: 40, color: "#22C55E" }, // Green
  { name: "Total Classes Missed", value: 12, color: "#FACC15" }, // Yellow 
];

const displayData = attendee === "Teachers" ? teacherData : data

const COLORS = displayData.map((item) => item.color);

  return (
    <div className="relative w-[200px] h-[200px] flex flex-col items-center justify-center">
      <ResponsiveContainer width={160} height={160}>
        <PieChart>
        <Pie
            data={displayData}
            cx="50%"
            cy="50%"
            innerRadius="84%" 
            outerRadius="100%"
            dataKey="value"
            cornerRadius={5}
            paddingAngle={1}
            stroke="none" 
            strokeWidth={0}
            rootTabIndex={-1}
            
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>

      {/* Centered Text */}
      <div className="absolute text-center px-1">
        <p className="font-bold text-em-black text-xs">{attendee === "Teachers" ? "Class Coverage Rate" : "School Attendance"}</p>
        <p className="text-em-black text-lg font-bold">{attendanceRate || "90%"} %</p>
      </div>
    </div>
  );
};

export default AttendanceDetailPieGauge;
