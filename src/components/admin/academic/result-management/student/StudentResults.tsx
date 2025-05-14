import CustomSelect from "@/components/select/CustomSelect";
import React from "react";
import StudentResultItem from "./StudentResultItem";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";

const data = [
  {
    image: "/images/user.png",
    studentName: "James Croyden",
    studentClass: "JSS 2 - Gold",
    totalSubjects: "13",
    overallScore: "70",
    grade: "A",
    remarks: "Excellent",
    link: "/admin/academic/result-management/students/123",
  },
  {
    image: "/images/user.png",
    studentName: "Joshua Adamson",
    studentClass: "JSS 2 - Gold",
    totalSubjects: "13",
    overallScore: "68",
    grade: "B",
    remarks: "Very Good",
    link: "/admin/academic/result-management/students/124",
  },
  {
    image: "/images/user.png",
    studentName: "Gary Vee",
    studentClass: "JSS 2 - Gold",
    totalSubjects: "13",
    overallScore: "86",
    grade: "A+",
    remarks: "Excellent",
    link: "/admin/academic/result-management/students/125",
  },
  {
    image: "/images/user.png",
    studentName: "Gary Vee",
    studentClass: "JSS 2 - Gold",
    totalSubjects: "13",
    overallScore: "56",
    grade: "C",
    remarks: "Fair",
    link: "/admin/academic/result-management/students/126",
  },
];

const StudentResults = () => {

  const { classesWithArms} = useClassWithArms();

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));

  return (
    <div className="px-12 py-[39px] space-y-8">
      <div className="w-fit">
        <CustomSelect
          label="Class"
          options={[
            { label: "All", value: "all" },
            ...transformedArms, 
          ]}
        />
      </div>
      <div className="space-y-3">
        {data.map((item, i) => (
          <StudentResultItem key={i} {...item} />
        ))}
      </div>
    </div>
  );
};

export default StudentResults;
