import React, { FC } from "react";
import Table from "@/components/datatable/Table";
import { Badge } from "@/components/ui/badge";
import { AssessmentSubjectResult } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { TableColumn } from "react-data-table-component";
import { mockAssessmentSubjectResults, transformSubjectResults } from "./teacherData";

type TableData = {
  subject: string;
  CA: string;
  exam: string;
  total: string;
  grade: string;
  classPosition: string;
  remark: string;
  classAverage: string;
  subjectId: string;
};


const createColumns = (forPDF = false): TableColumn<TableData>[] => [
  {
    name: "Subject",
    selector: (cell: TableData) => cell.subject,
  },
  {
    name: "CA(40)",
    selector: (cell: TableData) => cell.CA,
    center: true,
  },
  {
    name: "Exam(60)",
    selector: (cell: TableData) => cell.exam,
    grow: 0,
    center: true,
  },
  {
    name: "Total(100)",
    selector: (cell: TableData) => cell.total,
    grow: 0,
    center: true,
  },
  {
    name: "Grade",
    selector: (cell: TableData) => cell.grade,
    cell: (cell: TableData) => cell.grade,
    center: true,
  },
  {
    name: "Class Position",
    selector: (cell: TableData) => cell.classPosition,
    center: true,
  },
  {
    name: "Remark",
    selector: (cell: TableData) => cell.remark,
    cell: (cell: TableData) => (
        <Badge
          className={`${
            cell.remark === "Excellent"
              ? "text-success-green bg-[#4BB54333]"
              : cell.remark === "Good"
              ? "bg-primary-teal-100 text-primary-teal-300"
              : "text-error-red bg-[#E8503A33]"
          } rounded-[5px] min-w-[73px] flex flex-col items-center text-xs font-medium`}
        >
          {cell.remark}
        </Badge>
      ),
    center: true,
  },
  {
    name: "Class Average",
    selector: (cell: TableData) => cell.classAverage,
    center: true,
  },
];

const customStyles = {
  table: {
    style: {
      border: "1px solid #DBE5F0",
      borderTop: 0,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
    },
  },
  headRow: {
    style: {
      background: "#DBE5F0",
      borderTopLeftRadius: 9,
      borderTopRightRadius: 9,
    },
  },
  head: {
    style: {
      fontSize: 14,
      fontWeight: 500,
      color: "#566676",
    },
  },
  cells: {
    style: {
      paddingBlock: 16,
    },
  },
};

// PDF-friendly custom styles
const pdfCustomStyles = {
  ...customStyles,
  cells: {
    style: {
      paddingBlock: 8, // Reduced padding for PDF
      textAlign: "center",
    },
  },
};

interface StudentResultsProps {
  assessmentSubjectResult?: AssessmentSubjectResult[];
  forPDF?: boolean; // Flag to use PDF-optimized rendering
}

const StudentResults: FC<StudentResultsProps> = ({ 
  assessmentSubjectResult,
  forPDF = false 
}) => {
  // Use either mock data or real data
  const data = assessmentSubjectResult && assessmentSubjectResult.length > 0
    ? transformSubjectResults(assessmentSubjectResult)
    : transformSubjectResults(mockAssessmentSubjectResults);
  
  // Use appropriate column set based on usage
  const columns = createColumns(forPDF);
  const styles = forPDF ? pdfCustomStyles : customStyles;

  return (
    <div className={`${forPDF ? 'pdf-friendly-table' : 'two-theme-table'}`}>
      <Table
        columns={columns}
        data={data}
        customStyles={styles}
      />
    </div>
  );
};

export default StudentResults;