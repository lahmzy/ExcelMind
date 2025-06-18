import React from "react";
import { AssessmentType } from "@/types/assessment";
import AssessmentWrapper from "./AssessmentWrapper";

interface QuizProps {
  viewSubmissions: boolean;
  setViewSubmissions: React.Dispatch<React.SetStateAction<boolean>>;
}

const Quiz: React.FC<QuizProps> = ({ viewSubmissions, setViewSubmissions }) => {
  return (
    <AssessmentWrapper
      assessmentType={AssessmentType.QUIZ}
      viewSubmissions={viewSubmissions}
      setViewSubmissions={setViewSubmissions}
    />
  );
};

export default Quiz;
