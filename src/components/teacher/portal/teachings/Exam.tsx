import React from "react";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";

interface ExamProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const Exam: React.FC<ExamProps> = ({ viewSubmissions, setViewSubmissions }) => {
  return (
    <AssessmentWrapper
      assessmentType={AssessmentType.EXAM}
      viewSubmissions={viewSubmissions}
      setViewSubmissions={setViewSubmissions}
    />
  );
};

export default Exam;
