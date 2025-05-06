import CustomSelect from "@/components/select/CustomSelect";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getDateRangeLabels, getTodayDate } from "@/lib/utils";
import useTermSession from "@/store/attendance-store";
import { FC, useState,useEffect } from "react";
import { logOptions } from "./attendanceData";
import AttendancePieGauge from "./AttendancePieGuage";
import StudentSchoolAttendanceTable from "./StudentSchoolAttendanceTable";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";
import { useCurrentAcademicSession } from "@/hooks/graphql/queries/admin/useCurrentAcademicSession";
import { useAdminGetStudentsSchoolAttendanceSummary } from "@/hooks/graphql/queries/admin/academics/attendance/useAdminGetStudentSchoolAttendanceSummary";

interface StudentSchoolAttendanceProps {
  transformedArms: {label:string,value:string}[]
}

const StudentSchoolAttendance:FC<StudentSchoolAttendanceProps> = ({transformedArms}) => {
  const { classesWithArms} = useClassWithArms();
  
  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();


 

  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);

  const {attendanceAvailableFilterDates,defaultValue} = useAvailableFilterDates({dateFormat:3})

  console.log(defaultValue)

  


  const { term: termId, setTerm } = useTermSession();
  const { academicYear } = useCurrentAcademicSession(); 

 
  const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
    date: defaultValue,
    classLevelId: "all",
    log: "",
  });

  useEffect(() => {
    if (defaultValue) {
      setFilterOptions((prev) => ({ ...prev, date: defaultValue }));
    }
  }, [defaultValue]);

  const handleFilterOptions = (name: keyof typeof filterOptions, value: string) => {
    setFilterOptions((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="flex flex-col">
      <header className="flex items-center gap-3 px-3">
        <CustomSelect
          value={filterOptions?.date}
          name="date"
          options={attendanceAvailableFilterDates}
          label="Date:"
          onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
         <CustomSelect
          defaultValue={filterOptions.classLevelId}
          options={[{label:"All",value:"all"},...transformedArms]}
          label="Class"
          onChange={(e) => handleFilterOptions("classLevelId", e.target.value)}
        />
        <CustomSelect
          defaultValue={filterOptions.log}
          options={logOptions}
          label="Log:"
          onChange={(e) => handleFilterOptions("log", e.target.value)}
        />
      </header>
      <main className="pl-3 flex gap-7">
        <StudentSchoolAttendanceTable filterOptions={filterOptions} />
        <AttendancePieGauge classLevelId={filterOptions?.classLevelId} dateRange={filterOptions?.date} attendee="Students" />
      </main>
    </div>
  );
};

export default StudentSchoolAttendance;
