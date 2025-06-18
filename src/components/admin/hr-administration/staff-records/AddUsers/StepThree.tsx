import StudentsPreview from "./StudentsPreview";
// import TeachersPreview from "./teachers/TeachersPreview";

const StepThree = ({ isTeacher }: { isTeacher?: boolean }) => {
  return isTeacher ? <div>ksksk</div> : <StudentsPreview />;
};

export default StepThree;
