import React from "react";
import BasicProfileDetailOverviewCard from "../BasicProfileDetailOverviewCard";
import SubjectCard from "../SubjectCard";
import moment from "moment";

interface SubjectResponseDto {
  code?: string;
  description?: string;
  id: string;
  isCompulsory: boolean;
  passMark: number;
  subjectName: string;
}

interface ClassAndYearProps {
  classInfo: {
    currentClassId: string;
    currentClassName: string;
    department?: string;
    enrolledSince?: string;
    enrolledSubjects: SubjectResponseDto[];
    subjectCount: number;
  };
}

const ClassAndYear: React.FC<ClassAndYearProps> = ({ classInfo }) => {
  return (
    <div className="overview-shadow px-4 py-2 flex flex-col gap-8 rounded-[8px]">
      <h2 className="text-em-black font-medium text-sm">Class & Year:</h2>
      <div className="flex flex-col gap-4">
        <BasicProfileDetailOverviewCard definitionTerm="Current Class" definitionData={classInfo.currentClassName || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Enrolled Since" definitionData={moment(classInfo?.enrolledSince).format("YYYY") || ""} />
        <BasicProfileDetailOverviewCard definitionTerm="Department" definitionData={classInfo.department || ""} />
        <BasicProfileDetailOverviewCard
          definitionTerm="Subject Enrolled"
          definitionData={classInfo.subjectCount ? String(classInfo.subjectCount) : ""}
        />
        <div className="flex gap-2">
          <dt className="min-w-[160px] text-grey-500 font-normal text-sm">Subject</dt>
          <div className="flex flex-wrap gap-1">
            {classInfo.enrolledSubjects.map((item, index) => (
              <SubjectCard subjectName={item.subjectName} key={item.id} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassAndYear;
