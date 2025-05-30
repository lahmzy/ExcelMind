import React, { FC } from "react";
import AddRemark from "./AddRemark";
import PrincipalRemark from "./PrincipalRemark";

interface RemarksProp {
  classLevelId: string
  studentId:string
}

const Remarks:FC<RemarksProp> = ({classLevelId,studentId}) => {
  return (
    <div className="flex gap-4 mt-4">
      <AddRemark classLevelId={classLevelId} studentId={studentId} />
      <PrincipalRemark />
    </div>
  );
};

export default Remarks;
