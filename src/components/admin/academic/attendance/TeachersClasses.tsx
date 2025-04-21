import React, { FC } from "react";

interface TeachersClassProps {
  subject: string | string[]; 
  classTaught: string;
  bgTransparent?: boolean;
}

const TeachersClasses: FC<TeachersClassProps> = ({ subject, classTaught, bgTransparent }) => {
  const renderSubject = () => {
    if (Array.isArray(subject)) {
      return subject.join(", ");
    }
    return subject;
  };

  return (
    <div className={`flex justify-between items-center px-2 py-1 ${bgTransparent ? "bg-background" : "bg-grey-100"} rounded-lg`}>
      <span className="inline-block text-sm font-medium text-em-black">{renderSubject()}</span>
      <hr className="border-em-black transform rotate-90 w-3" />
      <span className="inline-block text-sm font-medium text-em-black whitespace-nowrap">{classTaught}</span>
    </div>
  );
};

export default TeachersClasses;
