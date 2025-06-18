import useAdminCreateUserStore from "@/store/admin-create-user-store";
import AddStudentFIleUpload from "./AddStudentFIleUpload";
import AddStudentManual from "./AddStudentManual";

const StepTwo = () => {
  const { selector } = useAdminCreateUserStore();
  return <>{selector === "manual" ? <AddStudentManual /> : <AddStudentFIleUpload />}</>;
};

export default StepTwo;
