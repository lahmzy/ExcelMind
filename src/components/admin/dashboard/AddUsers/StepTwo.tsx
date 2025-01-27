import useAdminCreateUserStore from "@/store/admin-create-user-store";
import AddStudentManual from "./AddStudentManual";
import AddStudentFIleUpload from "./AddStudentFIleUpload";

const StepTwo = () => {
	const { selector } = useAdminCreateUserStore();
	return <>{selector === "manual" ? <AddStudentManual /> : <AddStudentFIleUpload />}</>;
};

export default StepTwo;
