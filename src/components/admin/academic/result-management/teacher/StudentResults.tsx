import Table from "@/components/datatable/Table";
import { Badge } from "@/components/ui/badge";
import { AssessmentSubjectResult } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { FC } from "react";
import { TableColumn } from "react-data-table-component";
import NoResultsYet from "../student/NoResultsYet";
import { capitalizeFirstLetter } from "@/lib/utils";

type TableData = {
  subject: string;
  total: string;
  grade: string;
  classPosition: string;
  remark: string;
  classAverage: string;
  subjectId: string;
  [assessmentType: string]: string; // dynamic assessment columns
};


function getAllAssessmentTypes(subjects: AssessmentSubjectResult[] = []): string[] {
  const types = new Set<string>();
  subjects.forEach((subj) => {
    subj.assessments.forEach((a) => types.add(a.type));
  });
  return Array.from(types);
}


function transformSubjectResults(subjects: AssessmentSubjectResult[] = [], assessmentTypes: string[] = []): TableData[] {
  
  function toOrdinal(pos: number): string {
    const mod100 = pos % 100;
    if (mod100 >= 11 && mod100 <= 13) return pos + "th";
    switch (pos % 10) {
      case 1:
        return pos + "st";
      case 2:
        return pos + "nd";
      case 3:
        return pos + "rd";
      default:
        return pos + "th";
    }
  }
  return subjects.map((subj) => {
    const row: any = {
      subjectId: subj.subjectId,
      subject: subj.subjectName,
      total: String(subj.subjectTotalScore),
      grade: subj.grade,
      classPosition: subj.subjectClassPosition != null ? toOrdinal(subj.subjectClassPosition) : "NA",
      remark: subj.remarks,
      classAverage: subj.subjectClassAverage != null ? String(subj.subjectClassAverage) : "NA",
    };
    // Add dynamic assessment scores
    assessmentTypes.forEach((type) => {
      const entry = subj.assessments.find((e) => e.type === type);
      row[type] = entry ? String(entry.score) : "0";
    });
    return row;
  });
}

// Dynamic columns generator
function createColumns(assessmentTypes: string[], forPDF = false): TableColumn<TableData>[] {
  // Static columns before dynamic assessments
  const baseColumns: TableColumn<TableData>[] = [
    {
      name: "Subject",
      selector: (cell: TableData) => cell.subject,
    },
  ];

  // Dynamic assessment columns
  
  const dynamicColumns: TableColumn<TableData>[] = assessmentTypes.map((type) => ({
    name: capitalizeFirstLetter(type),
    selector: (cell: TableData) => cell[type],
    center: true,
  }));

  // Static columns after dynamic assessments
  const afterColumns: TableColumn<TableData>[] = [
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
          className={`$${"{"}
            cell.remark === "Excellent"
              ? "text-success-green bg-[#4BB54333]"
              : cell.remark === "Good"
              ? "bg-primary-teal-100 text-primary-teal-300"
              : "text-error-red bg-[#E8503A33]"}
            rounded-[5px] min-w-[73px] flex flex-col items-center text-xs font-medium`}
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

  return [...baseColumns, ...dynamicColumns, ...afterColumns];
}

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
      paddingBlock: 8, // R
      textAlign: "center",
    },
  },
};

interface StudentResultsProps {
  assessmentSubjectResult?: AssessmentSubjectResult[];
  forPDF?: boolean; // 
  isLoading?: boolean;
}

const StudentResults: FC<StudentResultsProps> = ({ assessmentSubjectResult, forPDF = false, isLoading }) => {
  
  const assessmentTypes =
    assessmentSubjectResult && assessmentSubjectResult.length > 0 ? getAllAssessmentTypes(assessmentSubjectResult) : [];

  // Transform data dynamically
  const data =
    assessmentSubjectResult && assessmentSubjectResult.length > 0
      ? transformSubjectResults(assessmentSubjectResult, assessmentTypes)
      : [];

  // Use appropriate column set based on usage
  const columns = createColumns(assessmentTypes, forPDF);
  const styles = forPDF ? pdfCustomStyles : customStyles;

  // Humanize assessment type names for headers as well
  function humanizeType(type: string) {
    return type ? type.charAt(0).toUpperCase() + type.slice(1).toLowerCase() : type;
  }

  // For empty state headers, show all possible dynamic headers
  const headers = [
    "Subject",
    ...assessmentTypes.map((type) => humanizeType(type)),
    "Total(100)",
    "Grade",
    "Class Position",
    "Remarks",
  ];

  return (
    <div className={`${forPDF ? "pdf-friendly-table" : "two-theme-table"}`}>
      {data?.length ? (
        <Table columns={columns} data={data} customStyles={styles} />
      ) : (
        <NoResultsYet headers={headers} isLoading={isLoading} />
      )}
    </div>
  );
};

export default StudentResults;
