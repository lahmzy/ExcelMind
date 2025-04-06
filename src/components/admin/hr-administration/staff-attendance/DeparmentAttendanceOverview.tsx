import { FC } from "react";

interface DepartmentAttendanceOverviewProp {
  departmentName: string;
  percentPresent: number;
  percentAbsent: number;
  percentLate: number;
}

const DeparmentAttendanceOverview: FC<DepartmentAttendanceOverviewProp> = ({
  departmentName,
  percentAbsent,
  percentPresent,
  percentLate,
}) => {
  return (
    <div className="flex justify-between items-center gap-6">
      <h3 className="text-grey-500 text-xs">{departmentName}</h3>
      <div className="relative w-full h-2 bg-grey-200 rounded-[2px]">
        <div className="absolute top-0 left-0 h-2 bg-success-green rounded-l" style={{ width: `${percentPresent}%` }} />
        <div
          className="absolute top-0 h-2 bg-warning-yellow rounded-[2px]"
          style={{ left: `${percentPresent}%`, width: `${percentAbsent}%` }}
        />
        <div
          className="absolute top-0 h-2 bg-error-red rounded-[2px]"
          style={{ left: `${percentPresent + percentAbsent}%`, width: `${percentLate}%` }}
        />
      </div>
    </div>
  );
};

export default DeparmentAttendanceOverview;
