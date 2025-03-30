import React from 'react'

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

interface StudentClassLevel {
  classArmName: string;
  className: string | null;
  id: string;
}

interface StudentType {
  avatarUrl: string | null;
  classLevel: StudentClassLevel;
  firstName: string;
  fullName: string;
  id: string;
  lastName: string;
}

const useTransfomedToFitTable = (data: StudentType[]): TableContent[]  => {
  return data.map((student) => {
    const { id, fullName, avatarUrl } = student;
    const { className, classArmName } = student.classLevel;

    // Combine className and classArmName. If className is missing, only use classArmName.
    const classLabel = [className, classArmName].filter(Boolean).join(" ").trim();

    return {
      id,
      students: fullName, 
      status: "",
      totalPresent: "2",
      totalLate:"2",
      totalAbsent: "2", 
      class: classLabel,
      avatarUrl,
    };
  });
}

export default useTransfomedToFitTable