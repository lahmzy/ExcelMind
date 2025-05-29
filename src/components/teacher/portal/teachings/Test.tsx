import React from "react";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";

interface TestProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const Test: React.FC<TestProps> = ({ viewSubmissions, setViewSubmissions }) => {
  return (
    <AssessmentWrapper
      assessmentType={AssessmentType.TEST}
      viewSubmissions={viewSubmissions}
      setViewSubmissions={setViewSubmissions}
    />
  );
};

export default Test;
