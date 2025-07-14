import CustomSelect from "@/components/select/CustomSelect";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getDateRangeLabels, getTodayDate } from "@/lib/utils";
import useTermSession from "@/store/attendance-store";
import { FC, useState } from "react";
import { logOptions } from "./attendanceData";
import StudentClassAttendanceTable from "./StudentClassAttendanceTable";
import useAvailableFilterDates from "@/hooks/graphql/queries/admin/academics/attendance/useAvailableFilterDates";


interface StudentClassAttendanceProps {
  transformedArms: {label:string,value:string}[]
}


const StudentClassAttendance:FC<StudentClassAttendanceProps> = ({transformedArms}) => {
  
  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();

  
  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);
  const { classesWithArms} = useClassWithArms();

  const {attendanceAvailableFilterDates} = useAvailableFilterDates({dateFormat:3})

  const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
    date: getTodayDate() || "",
    classLevelId: transformedArms?.[0]?.value,
    log: "",
  });

  console.log(filterOptions?.classLevelId,5)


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
          value={filterOptions.date}
          name="date"
          options={attendanceAvailableFilterDates}
          label="Date:"
          onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
        <CustomSelect
          value={filterOptions.classLevelId}
          options={transformedArms}
          label="Class"
          onChange={(e) => handleFilterOptions("classLevelId", e.target.value)}
        />
      </header>
      <main className="pl-3 flex gap-7">
        <StudentClassAttendanceTable filterOptions={filterOptions} />
      </main>
    </div>
  );
};

export default StudentClassAttendance;
