import NoAttendanceTaken from "../../academic/attendance/NoAttendanceTaken";
import DeparmentAttendanceOverview from "./DeparmentAttendanceOverview";
import StatusIndicator from "./StatusIndicator";
import { departmentAttendanceData, statusIndicator } from "./staffAttendanceData";

const DepartmentAttendance = () => {
  return (
    <div className="p-6 rounded-[10px] staff-shadow">
      <header className="flex justify-between items-center">
        <h2 className="text-base font-bold text-em-black">Attendance by Department</h2>
        <div className="flex gap-3 items-center justify-between">
          {statusIndicator.map((item, index) => (
            <StatusIndicator key={index} status={item} />
          ))}
        </div>
      </header>
      {/* <main className="flex flex-col gap-5 mt-6">
        {departmentAttendanceData.map((dept) => (
          <DeparmentAttendanceOverview
            key={dept.departmentName}
            departmentName={dept.departmentName}
            percentPresent={dept.percentPresent}
            percentAbsent={dept.percentAbsent}
            percentLate={dept.percentLate}
          />
        ))}
      </main> */}
      <NoAttendanceTaken />
    </div>
  );
};

export default DepartmentAttendance;
