import useTeacherGetMyClassStudents from "@/hooks/graphql/queries/teacher/useTeacherGetMyClassStudents";
import useTermSession from "@/store/attendance-store";
import { useClassTeacherClassesStore } from "@/store/class-teacher-classes-store";
import React from "react";
import StudentsTabTable from "./students/StudentsTabTable";
import StudentsTabTop from "./students/StudentsTabTop";

const StudentTab = () => {
  const { setData, data, setCurrentClassId, currentClassId } = useClassTeacherClassesStore();
  const { setTerm, term } = useTermSession();

  const { data: studentData, loading } = useTeacherGetMyClassStudents({
    termId: term?.termId,
    classLevelId: currentClassId || "",
    paginationsArgs: { page: 1, pageSize: 10 },
  });

  // Export to Excel helper (moved here to pass to top)
  const handleExport = async (selected: string[]) => {
    const exportStudents = selected.length ? (studentData || []).filter((s) => selected.includes(s.id)) : studentData || [];
    const rows = exportStudents.map((s) => [
      s.fullName || "",
      s.email || "",
      s.phoneNumber || "",
      s.avgAttendancePercentage || "",
      s.lastResultPosition || "",
      "",
    ]);
    const data = [["Student Name", "Email", "Phone Number", "Avg Attendance", "Positions", ""], ...rows];
    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
    XLSX.writeFile(workbook, "students.xlsx");
  };

  // State for selected students (lifted up)
  const [selected, setSelected] = React.useState<string[]>([]);

  return (
    <div>
      <StudentsTabTop onExport={() => handleExport(selected)} />
      <StudentsTabTable isLoading={loading} myClassStudents={studentData || []} selected={selected} setSelected={setSelected} />
    </div>
  );
};

export default StudentTab;
