import React from "react";
import StudentsPreview from "./StudentsPreview";
import TeachersPreview from "./teachers/TeachersPreview";

const StepThree = ({ isTeacher }: { isTeacher?: boolean }) => {
  return isTeacher ? <TeachersPreview /> : <StudentsPreview />;
};

export default StepThree;
