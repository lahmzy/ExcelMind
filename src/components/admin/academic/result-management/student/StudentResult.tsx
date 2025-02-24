"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImportCurve, SearchNormal } from "iconsax-react";
import React from "react";
import { TableColumn } from "react-data-table-component";
import StudentResultStats from "./StudentResultStats";

type TableData = {
  subject: string;
  totalScore: string;
  grade: string;
  position: string;
  remark: string;
  assessment: string;
  midterm: string;
  exam: string;
};

const tableData: TableData[] = [
  {
    assessment: "20/25",
    exam: "40/60",
    grade: "A+",
    midterm: "15/15",
    position: "1 of 30",
    remark: "Excellent",
    subject: "Mathematics",
    totalScore: "75/100",
  },
  {
    assessment: "20/25",
    exam: "40/60",
    grade: "A+",
    midterm: "15/15",
    position: "1 of 30",
    remark: "Excellent",
    subject: "English Language",
    totalScore: "75/100",
  },
  {
    assessment: "20/25",
    exam: "40/60",
    grade: "A+",
    midterm: "15/15",
    position: "1 of 30",
    remark: "Excellent",
    subject: "Physics",
    totalScore: "75/100",
  },
];

const column: TableColumn<TableData>[] = [
  {
    name: "S/N",
    cell: (cell: TableData, i) => <span>{i + 1}</span>,
    grow: 0,
    // width: "80px",
  },
  {
    name: "Subject",
    selector: (cell: TableData) => cell.subject,
  },
  {
    name: "Obtained Score (%)",
    selector: (cell: TableData) => cell.totalScore,
  },
  {
    name: "Grade",
    selector: (cell: TableData) => cell.grade,
    grow: 0,
  },
  {
    name: "Class position",
    selector: (cell: TableData) => cell.position,
    grow: 0,
  },
  {
    name: "Remark",
    selector: (cell: TableData) => cell.position,

    cell: (cell: TableData) => (
      <Badge className="rounded-[5px] bg-primary-light-blue-100 text-primary-light-blue-300 hover:bg-primary-light-blue-100 text-xs font-medium">
        {cell.remark}
      </Badge>
    ),
  },
  {
    name: "Continuous Assessment (%)",
    selector: (cell: TableData) => cell.assessment,
    center: true,
  },
  {
    name: "Mid-term-test (%)",
    selector: (cell: TableData) => cell.midterm,
    center: true,
  },
  {
    name: "End-of-term Exam (%)",
    selector: (cell: TableData) => cell.totalScore,
    center: true,
  },
];

const StudentResult = () => {
  return (
    <div>
      <h3 className="mb-6 font-bold text-lg tracking-[0%] text-black">Subject Result</h3>
      <div className="flex justify-between gap-6 mb-4">
        <div className="flex gap-3">
          <CustomSelect label="Grade" options={[{ label: "All", value: "all" }]} />
          <CustomSelect label="Subject" options={[{ label: "All", value: "all" }]} />
        </div>
        <div className="flex gap-4">
          <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2 xl:min-w-[347px]">
            <SearchNormal size={18} color="#8999A9" />
            <input
              type="text"
              placeholder="Search subject"
              className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
            />
          </div>
          <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
            <ImportCurve size="16" color="#094989" />
            Download term report card
          </Button>
        </div>
      </div>
      <div className="two-theme-table">
        <Table columns={column} data={tableData} customStyles={customStyles} />
        <div className="border border-t-0 rounded-b-[10px]">
          <StudentResultStats />
        </div>
      </div>
    </div>
  );
};

export default StudentResult;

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
