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

  const { data: curriculumSubmissions, loading } = useAdminGetLessonPlanSubmissions({
    classId: filterOptions?.class ?? undefined,
    weekNumber: filterOptions?.week ?? undefined,
    subjectId: filterOptions?.subject ?? undefined,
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

        {curriculumSubmissions?.length ? <LessonPlanDisplay filterOptions={filterOptions} isLoading={loading} handleFilterOptions={handleFilterOptions} curriculumSubmissions={curriculumSubmissions || []} /> : <NoLessonPlanConfiguration /> }
    </div>
  )
}

export default LessonPlan
