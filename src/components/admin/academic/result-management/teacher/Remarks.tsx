import React, { FC } from "react";
import AddRemark from "./AddRemark";
import PrincipalRemark from "./PrincipalRemark";

interface RemarksProp {
  classLevelId: string
  studentId:string
  adminRemarks?: string;
  adminSignatureUrl?: string;
  teacherRemarks?: string;
  teacherSignatureUrl?: string;
}

const Remarks:FC<RemarksProp> = ({classLevelId,studentId,adminRemarks,teacherSignatureUrl,adminSignatureUrl,teacherRemarks}) => {
  return (
    <div className="flex gap-4 mt-4">
      <AddRemark classLevelId={classLevelId} studentId={studentId} initialRemark={teacherRemarks} teacherSignatureUrl={teacherSignatureUrl} />
      <PrincipalRemark adminSignatureUrl={adminSignatureUrl} adminRemarks={adminRemarks} />
    </div>
  );
};

export default Remarks;
