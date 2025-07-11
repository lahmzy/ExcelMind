import { Avatar } from "@/components/global/Avatar";
import SheetModal from "@/components/modal/SheetModal";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import useTeacherGetStudentsAssessment from "@/hooks/graphql/queries/teacher/useTeacherGetStudentsAssessment";
import useTermSession from "@/store/attendance-store";
import { useClassTeacherClassesStore } from "@/store/class-teacher-classes-store";
import { ArrowRight2, ExportSquare, Trash } from "iconsax-react";
import React from "react";
import NoMyClassData from "../../NoMyClassData";
import AssessmentDetailSheet from "../../students/assessment/AssessmentDetailSheet";

export const studentsInfo = [
  {
    name: "Jacob Jones",
    reg: "ANS/2019/098",
    assignments: 6,
    completed: 4,
    score: "85/100",
    remark: { label: "Excellent", color: "text-[#4bb543] bg-[rgba(75,181,67,0.2)]" },
  },
  {
    name: "Kristin Watson",
    reg: "ANS/2019/098",
    assignments: 6,
    completed: 5,
    score: "75/100",
    remark: { label: "Very good", color: "text-[#298ece] bg-[#cae4f4]" },
  },
  {
    name: "Brooklyn Simmons",
    reg: "ANS/2019/098",
    assignments: 5,
    completed: 2,
    score: "65/100",
    remark: { label: "Good", color: "text-[#24b7c9] bg-[#d4f4f7]" },
  },
  {
    name: "Eleanor Pena",
    reg: "ANS/2019/098",
    assignments: 6,
    completed: 1,
    score: "50/100",
    remark: { label: "Average", color: "text-[#f8a60a] bg-[rgba(248,166,10,0.2)]" },
  },
  {
    name: "Bessie Cooper",
    reg: "ANS/2019/098",
    assignments: 7,
    completed: 0,
    score: "40/100",
    remark: { label: "Poor", color: "text-[#eb6449] bg-[#fce8e3]" },
  },
  {
    name: "Devon Lane",
    reg: "ANS/2019/098",
    assignments: 4,
    completed: 3,
    score: "10/100",
    remark: { label: "Fail", color: "text-[#db4a35] bg-[rgba(232,80,58,0.2)]" },
  },
];

const MyClassAssignmentAllSubject = () => {
  const { setData, data, setCurrentClassId, currentClassId } = useClassTeacherClassesStore();
  const { setTerm, term } = useTermSession();

  const { data: studentData, loading } = useTeacherGetStudentsAssessment({
    termId: term?.termId,
    classLevelId: currentClassId || "",
    paginationArgs: { page: 1, pageSize: 10 },
    assessmentType: "ASSIGNMENT",
  });

  console.log("Fetched studentData:", studentData); // Debug: check data shape
  const getRemarkColor = (remark: string) => {
    switch (remark?.toLowerCase()) {
      case "excellent":
        return "text-[#4bb543] bg-[rgba(75,181,67,0.2)]";
      case "very good":
        return "text-[#298ece] bg-[#cae4f4]";
      case "good":
        return "text-[#24b7c9] bg-[#d4f4f7]";
      case "average":
        return "text-[#f8a60a] bg-[rgba(248,166,10,0.2)]";
      case "poor":
        return "text-[#eb6449] bg-[#fce8e3]";
      case "fail":
        return "text-[#db4a35] bg-[rgba(232,80,58,0.2)]";
      default:
        return "text-grey-500 bg-grey-100";
    }
  };

  const headers = ["Student Name", "Assignment Given", "Completed Assignment", "Overall Score (Average)", "Remark", ""];

  // State for selected students (for export)
  const [selected, setSelected] = React.useState<string[]>([]);

  // Export to Excel helper
  const handleExport = async () => {
    const exportStudents = selected.length ? (studentData || []).filter((s) => selected.includes(s.id)) : studentData || [];
    const rows = exportStudents.map((s) => [
      s.fullName ?? "",
      s.admissionNumber ?? "",
      s.assignmentsGiven ?? "",
      s.completedAssignments ?? "",
      s.overallScore ?? "",
      s.remark ?? "",
    ]);
    const data = [
      ["Student Name", "Admission Number", "Assignment Given", "Completed Assignment", "Overall Score", "Remark"],
      ...rows,
    ];
    const XLSX = await import("xlsx");
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Assignments");
    XLSX.writeFile(workbook, "class-assignments.xlsx");
  };

  return (
    <div className="w-full">
      {/* Table Actions & Title */}
      <div className="flex justify-between items-center px-4 py-4">
        <div className="flex items-center gap-4">
          <h2 className="text-lg font-bold text-em-black">All Subject</h2>
          <div className="flex items-center gap-2">
            <span className="text-xs text-em-black font-medium">Sort by :</span>
            <Select defaultValue="Remark">
              <SelectTrigger className="w-[180px] px-3 py-6 background min-h-10 text-em-black font-medium text-xs">
                <SelectValue className="text-em-black font-medium text-xs h" placeholder="sort By:" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Remark">Remark</SelectItem>
                <SelectItem value="OverallScore">Overall Score</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium">
            <Trash size={16} color="#8999A9" />
            <span>Remove</span>
          </Button>
          <Button
            onClick={handleExport}
            className="h-[39px] inline-flex gap-2 rounded-sm px-2 border border-grey-300 bg-background text-xs text-em-black font-medium"
          >
            <ExportSquare size={16} color="#8999A9" />
            <span>Export</span>
          </Button>
        </div>
      </div>

      {/* Table */}
      {!studentData || !Array.isArray(studentData) || studentData.length === 0 ? (
        <NoMyClassData isLoading={loading} headers={headers} />
      ) : (
        <Table>
          <TableHeader className="bg-grey-100">
            <TableRow>
              <TableHead className="text-grey-500 font-medium text-sm leading-[18.9px] py-6  ">
                <p className="flex items-center gap-2">
                  <input type="checkbox" className="mr-2 size-5 rounded-[4px]" />
                  <span>Student Name</span>
                </p>
              </TableHead>
              <TableHead>Assignment Given</TableHead>
              <TableHead>Completed Assignment</TableHead>
              <TableHead>Overall Score (Average)</TableHead>
              <TableHead>Remark</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {studentData.map((student) => (
              <TableRow className="border-b border-b-grey-200" key={student.id}>
                <TableCell className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    className="mr-2 size-5 rounded-[4px]"
                    checked={selected.includes(student.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelected((prev) => [...prev, student.id]);
                      } else {
                        setSelected((prev) => prev.filter((id) => id !== student.id));
                      }
                    }}
                  />
                  <Avatar width={44} height={44} src={student.avatarUrl} alt={student.fullName} />
                  <div className="flex flex-col gap-1">
                    <label htmlFor={student.fullName} className="font-bold text-em-black text-sm">
                      {student.fullName}
                    </label>
                    <p className="text-xs font-medium text-em-black">{student.admissionNumber}</p>
                  </div>
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.assignmentsGiven}</TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">
                  {student.completedAssignments}
                </TableCell>
                <TableCell className="text-sm font-medium text-grey-500 py-4 text-center ">{student.overallScore}</TableCell>
                <TableCell>
                  <button className={`px-3 py-1 rounded min-w-[156px] ${getRemarkColor(student.remark)} text-xs font-medium`}>
                    {student.remark}
                  </button>
                </TableCell>
                <TableCell>
                  <SheetModal className="lg:min-w-[658px]" side="right" content={<AssessmentDetailSheet />}>
                    <button className="h-6 px-3">
                      <ArrowRight2 size={20} color="#094989" />
                    </button>
                  </SheetModal>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default MyClassAssignmentAllSubject;
