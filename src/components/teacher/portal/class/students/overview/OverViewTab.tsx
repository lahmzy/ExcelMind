import useTermSession from "@/store/attendance-store";
import { FC } from "react";
import BasicInfo from "./BasicInfo";
import ClassAndYear from "./ClassAndYear";

import useTeacherGetStudentDetails from "@/hooks/graphql/queries/teacher/useTeacherGetStudentDetails";

interface OverViewTabProps {
  studentId: string;
}

const OverViewTab: FC<OverViewTabProps> = ({ studentId }) => {
  const { term } = useTermSession();

  const { data, loading } = useTeacherGetStudentDetails({ termId: term?.termId, studentId: studentId });

  const basicInfo = {
    admissionNumber: "",
    address: "",
    age: 0,
    avatarUrl: "",
    dateOfBirth: "",
    email: "",
    fullName: "",
    gender: "",
    id: "",
    phoneNumber: "",
  };

  const classInfo = {
    currentClassId: "",
    currentClassName: "",
    department: "",
    enrolledSince: "",
    enrolledSubjects: [],
    subjectCount: 0,
  };

  return loading ? (
    <p className="text-em-black min-h-[100px] font-medium">Loading Student Details...</p>
  ) : (
    <div className="flex flex-col gap-4">
      <BasicInfo basicInfo={data?.basicInfo || basicInfo} />
      <ClassAndYear classInfo={data?.classInfo || classInfo} />
      <footer className="flex flex-col gap-2">
        <h3 className="text-grey-400 text-lg font-medium">Write a remark</h3>
        {/* <textarea
          rows={4}
          className="p-4 h-[93px] text-em-black font-medium border border-grey-200 rounded-[5px]"
          placeholder="Excellent participation in class discussions"
        /> */}
        <p className="text-grey-400 font-medium text-base">{data?.remarks || ""}</p>
      </footer>
    </div>
  );
};

export default OverViewTab;
