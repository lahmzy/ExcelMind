import React,{useState} from 'react'
import LessonPlanDisplay from './LessonPlanDisplay';
import NoLessonPlanConfiguration from './NoLessonPlanConfiguration';
import useAdminGetLessonPlanSubmissions from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetLessonPlanSubmissions";

const LessonPlan = () => {


   const [filterOptions, setFilterOptions] = useState<{ class: string; subject: string; status: string; week: number }>({
    class: "",
    subject: "",
    status: "",
    week: 0,
  });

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
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div>
        {loading ? <p className="text-em-black justify-center items-center min-h-[200px]">Loading Lesson Plans </p> :lessonPlanSubmissions?.length ? <LessonPlanDisplay filterOptions={filterOptions} isLoading={loading} handleFilterOptions={handleFilterOptions} lessonPlanSubmissions={lessonPlanSubmissions || []} /> : <NoLessonPlanConfiguration /> }
    </div>
  )
}

export default LessonPlan
