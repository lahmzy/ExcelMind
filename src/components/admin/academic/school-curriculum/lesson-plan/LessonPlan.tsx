import useAdminGetLessonPlanSubmissions from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";
import { useState } from "react";
import LessonPlanDisplay from "./LessonPlanDisplay";
import useAdminGetLessonPlanByFilter from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanByFilter";

const LessonPlan = () => {
  const [filterOptions, setFilterOptions] = useState<{ class: string; subject: string; status: string; week: number }>({
    class: "",
    subject: "",
    status: "",
    week: 0,
  });

<<<<<<< adminLessonPlanNew
  // const { data: lessonPlanSubmissions, loading,refetch } = useAdminGetLessonPlanSubmissions({
  //   classId: filterOptions?.class !== "" ? filterOptions?.class : undefined,
  //   weekNumber: filterOptions?.week !== 0 ? filterOptions?.week : undefined,
  //   ...(filterOptions?.subject && { subjectId: filterOptions?.subject }),
  //   status:
  //     filterOptions?.status === "APPROVED"
  //       ? "APPROVED"
  //       : filterOptions?.status === "NOT_SUBMITTED"
  //         ? "NOT_SUBMITTED"
  //         : filterOptions?.status === "SUBMITTED"
  //           ? "SUBMITTED"
  //           : filterOptions?.status === "REJECTED"
  //             ? "REJECTED"
  //             : filterOptions?.status === "OVERDUE"
  //               ? "OVERDUE"
  //               : undefined,
  // });

  const {data:lessonPlanSubmissions,loading,refetch} = useAdminGetLessonPlanByFilter({
    ...(filterOptions?.subject && { subjectId: filterOptions?.subject })
  })

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string | number) => {
=======
  const { data: lessonPlanSubmissions, loading } = useAdminGetLessonPlanSubmissions({
    classId: filterOptions?.class !== "" ? filterOptions?.class :  undefined,
    weekNumber: filterOptions?.week !== 0 ? filterOptions?.week : undefined,
    ...(filterOptions?.subject && {subjectId:filterOptions?.subject}),
    status:
      filterOptions?.status === "APRROVED"
        ? "APPROVED"
        : filterOptions?.status === "NOT_SUBMITTED"
          ? "NOT_SUBMITTED"
          : filterOptions?.status === "SUBMITTED"
            ? "SUBMITTED"
            : filterOptions?.status === "REJECTED"
              ? "REJECTED"
              : filterOptions?.status === "OVERDUE"
                ? "OVERDUE"
                : undefined,
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string|number) => {
>>>>>>> develop
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
<<<<<<< adminLessonPlanNew
      {loading ? (
        <p className="text-em-black justify-center items-center min-h-[200px]">Loading Lesson Plans </p>
      ) : (
        <LessonPlanDisplay
          filterOptions={filterOptions}
          isLoading={loading}
          handleFilterOptions={handleFilterOptions}
          lessonPlanSubmissions={lessonPlanSubmissions || []}
          refetch={refetch}
        />
      )}
=======
        {loading ? <p className="text-em-black justify-center items-center min-h-[200px]">Loading Lesson Plans </p> : <LessonPlanDisplay filterOptions={filterOptions} isLoading={loading} handleFilterOptions={handleFilterOptions} lessonPlanSubmissions={lessonPlanSubmissions || []} /> }
>>>>>>> develop
    </div>
  );
};

export default LessonPlan;
