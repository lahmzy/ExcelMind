import CustomSelect from "@/components/select/CustomSelect";
import useAdminGetStudentResult, {
  AdminStudentResultItem,
} from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResult";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import useTermSession from "@/store/attendance-store";
import React, { useEffect } from "react";
import jacobJones from "../../../../../../public/images/jacobJones.png";
import StudentResultItem from "./StudentResultItem";

const staticData = [
  {
    image: "/images/user.png",
    studentName: "James Croyden",
    studentClass: "JSS 2 - Gold",
    totalSubjects: "13",
    overallScore: "70",
    grade: "A",
    remarks: "Excellent",
    link: "/admin/academic/result-management/students/123",
    resultStatus: "PENDING",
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
    resultStatus: "PENDING",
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
    resultStatus: "PENDING",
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
    resultStatus: "PENDING",
  },
];

const StudentResults = () => {
  const { classesWithArms } = useClassWithArms();

  const { setTerm, term } = useTermSession();

  const { terms: schoolTerm } = useTerms();

  const { data: apiData, loading } = useAdminGetStudentResult({ termId: term?.termId });

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));

  useEffect(() => {
    if (schoolTerm && schoolTerm.length > 0) {
      const currentTerm = schoolTerm.find((term) => term.isActive);

      console.log(currentTerm);
      if (currentTerm) {
        setTerm({ termId: currentTerm?.id, termLabel: currentTerm.name });
      }
    }
  }, [schoolTerm, setTerm]);

  const transformedData = React.useMemo(() => {
    if (!apiData) return [];
    return apiData.map((item: AdminStudentResultItem) => ({
      image: item.student.avatarUrl || jacobJones,
      studentName: item.student.fullName,
      studentClass: `${item.classLevelName}`,
      totalSubjects: String(item.totalSubjects),
      overallScore: String(item.overallScore),
      grade: item.grade,
      remarks: item.remark || "-",
      link: `/admin/academic/result-management/students/${item.resultId}`,
      resultStatus: item?.resultStatus,
    }));
  }, [apiData]);

  return (
    <div className="px-12 py-[39px] space-y-8">
      <div className="w-fit">
        <CustomSelect label="Class" options={[{ label: "All", value: "all" }, ...transformedArms]} />
      </div>
      <div className="space-y-3">
        {loading ? (
          <p>Loading… student result</p>
        ) : transformedData.length ? (
          transformedData.map((item, i) => <StudentResultItem key={i} {...item} />)
        ) : (
          <p>No Students Result Available</p>
        )}
      </div>
    </div>
  );
};

export default StudentResults;
