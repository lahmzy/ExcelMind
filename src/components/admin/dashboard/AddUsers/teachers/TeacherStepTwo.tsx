import useAdminCreateUserStore from "@/store/admin-create-user-store";
import AddTeacherManual from "./AddTeacherManual";
import TeachersFileUpload from "./TeachersFileUpload";

const TeacherStepTwo = () => {
  const { selector } = useAdminCreateUserStore();
  return <>{selector === "manual" ? <AddTeacherManual /> : <TeachersFileUpload />}</>;
};

export default TeacherStepTwo;
