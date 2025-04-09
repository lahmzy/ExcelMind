import CustomSelect from "@/components/select/CustomSelect";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { useTerms } from "@/hooks/graphql/queries/admin/useTerms";
import { getDateRangeLabels, getTodayDate } from "@/lib/utils";
import useTermSession from "@/store/attendance-store";
import { useState } from "react";
import { logOptions } from "./attendanceData";
import StudentClassAttendanceTable from "./StudentClassAttendanceTable";

const StudentClassAttendance = () => {
  const { classesWithArms } = useClassWithArms();

  const { terms } = useTerms();
  const { term: schoolTerm } = useTermSession();

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));

  const currentSchoolTerm = terms.find((item) => item.id === schoolTerm.termId);

  const attendanceAvailableFilterDates = getDateRangeLabels(currentSchoolTerm?.startDate, currentSchoolTerm?.endDate);

  const [filterOptions, setFilterOptions] = useState<{ date: string; classLevelId: string; log: string }>({
    date: getTodayDate() || "",
    classLevelId: "ecb8c57f-83bb-44f0-aee8-dacee8cf6e2a",
    log: "",
  });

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
          defaultValue={filterOptions.date}
          name="date"
          options={attendanceAvailableFilterDates}
          label="Date:"
          onChange={(e) => handleFilterOptions("date", e.target.value)}
        />
        <CustomSelect
          defaultValue={filterOptions.classLevelId}
          options={transformedArms}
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
        <StudentClassAttendanceTable filterOptions={filterOptions} />
      </main>
    </div>
  );
};

export default StudentClassAttendance;
