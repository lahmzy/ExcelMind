import React from "react";

interface TableContent {
  id: string;
  students: string;
  status: string;
  totalPresent: string;
  totalLate: string;
  totalAbsent: string;
  class: string;
  avatarUrl: string | null;
}

interface TeacherAttendanceStudentSummary {
  email: string;
  fullName: string;
  id: string;
  status: string;
  totalAbsent: number;
  totalLate: number;
  totalPresent: number;
}

const useTransfomedToFitTable = (data: TeacherAttendanceStudentSummary[]): TableContent[] => {
  return data.map((student) => {
    return {
      id: student.id,
      students: student.fullName,
      status: student.status,
      totalPresent: student.totalPresent.toString(),
      totalLate: student.totalLate.toString(),
      totalAbsent: student.totalAbsent.toString(),
      class: "", // No class information provided in TeacherAttendanceStudentSummary
      avatarUrl: "", // Returning empty string since avatarUrl is not provided by the backend
    };
  });
};

export default useTransfomedToFitTable;
