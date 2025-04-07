import React, { FC } from 'react';

export interface StatusIndicatorProps {
  status: "Present" | "Absent" | "Late";
}

const StatusIndicator: FC<StatusIndicatorProps> = ({ status }) => {
  return (
    <div className="flex items-center gap-2">
      <span
        className={`inline-block w-2 h-2 rounded-full ${
          status === "Present"
            ? "bg-success-green"
            : status === "Absent"
            ? "bg-error-red"
            : "bg-warning-yellow"
        }`}
      ></span>
      <p className="text-[8px] font-medium text-grey-500">{status}</p>
    </div>
  );
};

export default StatusIndicator;
