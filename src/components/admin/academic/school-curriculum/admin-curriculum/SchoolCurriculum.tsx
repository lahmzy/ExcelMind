import useAdminGetCurriculum from "@/hooks/graphql/queries/admin/academics/school-curriculum/useAdminGetCurriculum";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useEffect, useState } from "react";
import NoCurriculumYet from "../NoCurriculumYet";
import CurriculumDisplay from "./CurriculumDisplay";

const SchoolCurriculum = () => {
  const [filterOptions, setFilterOptions] = useState<{ class?: string }>({
    class:"",
  });

  const { academicYear } = useCurrentAcademicSession();

  const {
    data: adminCurriculum,
    loading,
    refetch,
  } = useAdminGetCurriculum({
    classLevel: filterOptions?.class !=="" ? filterOptions?.class : undefined,
    academicSessionId: academicYear ? academicYear?.id : undefined,
  });

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(()=> {
    refetch()
  },[])

  return (
    <div>
      {loading ? (
        <p className="text-em-black justify-center items-center min-h-200">Loading School Curriculm</p>
      ) : adminCurriculum.length ? (
        <CurriculumDisplay
          curriculums={adminCurriculum || []}
          filterOptions={filterOptions}
          handleFilterOptions={handleFilterOptions}
          refetch={refetch}
        />
      ) : (
        <NoCurriculumYet />
      )}
    </div>
  );
};

export default SchoolCurriculum;
