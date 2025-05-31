import React from "react";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";

interface CAProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const CA: React.FC<CAProps> = ({ viewSubmissions, setViewSubmissions }) => {
  return (
    <AssessmentWrapper
      assessmentType={AssessmentType.CA}
      viewSubmissions={viewSubmissions}
      setViewSubmissions={setViewSubmissions}
    />
  );
};

export default CA;
