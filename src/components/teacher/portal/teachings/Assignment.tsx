import React from "react";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";

interface AssignmentProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const Assignment: React.FC<AssignmentProps> = ({ viewSubmissions, setViewSubmissions }) => {
  return (
    <AssessmentWrapper
      assessmentType={AssessmentType.ASSIGNMENT}
      viewSubmissions={viewSubmissions}
      setViewSubmissions={setViewSubmissions}
    />
  );
};

export default Assignment;
