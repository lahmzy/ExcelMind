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
      <h3 className="text-grey-500 text-xs min-w-[90px]">{departmentName}</h3>
      <div className="relative w-full flex gap-6 h-2 bg-transparent rounded-[2px]">
        <div className="top-0 left-0 h-2 bg-success-green rounded-l" style={{ width: `${percentPresent}%` }} />
        <div
          className="top-0 h-2 bg-error-red rounded-[2px]"
          style={{width: `${percentAbsent}%` }}
        />
        <div
          className="top-0 h-2 bg-warning-yellow rounded-[2px]"
          style={{width: `${percentLate}%` }}
        />
      </div>
    </div>
  );
};

export default DeparmentAttendanceOverview;
