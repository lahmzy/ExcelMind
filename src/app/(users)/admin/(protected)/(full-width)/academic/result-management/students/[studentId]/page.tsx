import React from "react";

const Student = ({ params }: { params: { studentId: string } }) => {
  return <div>Student {params.studentId}</div>;
};

export default Student;
