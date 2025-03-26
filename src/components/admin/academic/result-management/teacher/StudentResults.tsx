import Table from "@/components/datatable/Table";
import { Badge } from "@/components/ui/badge";
import React from "react";
import { TableColumn } from "react-data-table-component";

type TableData = {
  subject: string;
  CA: string;
  exam: string;
  total: string;
  grade: string;
  classPosition: string;
  remark: string;
  classAverage: string;
};

const column: TableColumn<TableData>[] = [
  {
    name: "Subject",
    selector: (cell: TableData) => cell.subject,
  },
  {
    name: "CA(40)",
    selector: (cell: TableData) => cell.CA,
  },
  {
    name: "Exam(60)",
    selector: (cell: TableData) => cell.exam,
    grow: 0,
  },
  {
    name: "Total(100)",
    selector: (cell: TableData) => cell.total,
    grow: 0,
  },
  {
    name: "Grade",
    selector: (cell: TableData) => cell.grade,
    cell: (cell: TableData) => cell.grade,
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
        className={`${cell.remark === "Excellent" ? "text-success-green bg-[#4BB54333]" : cell.remark === "Good" ? "bg-primary-teal-100 text-primary-teal-300" : "text-error-red bg-[#E8503A33]"} rounded-[5px] min-w-[73px] flex flex-col items-center text-xs font-medium`}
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

const tableData: TableData[] = [
  {
    subject: "English Language",
    CA: "20",
    exam: "50",
    total: "70",
    grade: "A",
    classPosition: "1st",
    remark: "Excellent",
    classAverage: "69.6",
  },
  {
    subject: "Mathematics",
    CA: "30",
    exam: "60",
    total: "70",
    grade: "A",
    classPosition: "1st",
    remark: "Excellent",
    classAverage: "69.6",
  },
  {
    subject: "Economics",
    CA: "40",
    exam: "45",
    total: "85",
    grade: "A",
    classPosition: "4th",
    remark: "Good",
    classAverage: "69.6",
  },
  {
    subject: "Geography",
    CA: "40",
    exam: "45",
    total: "85",
    grade: "A",
    classPosition: "2nd",
    remark: "Excellent",
    classAverage: "69.6",
  },
  {
    subject: "Physics",
    CA: "10",
    exam: "25",
    total: "30",
    grade: "F",
    classPosition: "36th",
    remark: "Fail",
    classAverage: "69.6",
  },
  {
    subject: "Accounting",
    CA: "10",
    exam: "30",
    total: "40",
    grade: "A",
    classPosition: "1st",
    remark: "Excellent",
    classAverage: "69.6",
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

const StudentResults = () => {
  return (
    <div className="two-theme-table">
      <Table columns={column} data={tableData} customStyles={customStyles} />
    </div>
  );
};

export default StudentResults;
