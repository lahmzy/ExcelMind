import useAdminCreateUserStore from "@/store/admin-create-user-store";
import TeachersFileUpload from "./TeachersFileUpload";
import AddTeacherManual from "./AddTeacherManual";

const TeacherStepTwo = () => {
	const { selector } = useAdminCreateUserStore();
	return (
		<>{selector === "manual" ? <AddTeacherManual /> : <TeachersFileUpload />}</>
	);
};

export default TeacherStepTwo;
