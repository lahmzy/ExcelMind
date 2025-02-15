import React, { FC } from "react";

interface TeachersClassProps {
  subject: string;
  classTaught: string;
}

const TeachersClasses: FC<TeachersClassProps> = ({subject,classTaught}) => {
  return (
    <div className="flex justify-between items-center px-2 py-1 bg-grey-100 rounded-lg">
      <span className="inline-block text-sm font-medium text-em-black">{subject}</span>
      <hr className="border-em-black tranform rotate-90 w-3" />
      <span className="inline-block text-sm font-medium text-em-black whitespace-nowrap">{classTaught}</span>
    </div>
  );
};

export default TeachersClasses;
