import React from "react";
import AddRemark from "./AddRemark";
import PrincipalRemark from "./PrincipalRemark";

const Remarks = () => {
  return (
    <div className="flex gap-4 mt-4">
      <AddRemark />
      <PrincipalRemark />
    </div>
  );
};

export default Remarks;
