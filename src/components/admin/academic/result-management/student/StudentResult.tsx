"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ImportCurve, SearchNormal } from "iconsax-react";
import React, { FC } from "react";
import { TableColumn } from "react-data-table-component";
import StudentResultStats from "./StudentResultStats";

import Remarks from "./Remarks";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import NoResultsYet from "./NoResultsYet";
import { AttendanceStatistics, SubjectResult } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";
import { useMemo } from "react";
import { ResultSummary,CumulativeResultStats } from "@/hooks/graphql/queries/admin/result-management/useAdminGetStudentResultDetail";
import DisapproveResult from "../DisapproveResult";
import AdminStudentAttributes from "./AdminStudentAttributes";
import ApproveResult from "../ApproveResult";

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
  },
  {
    name: "Class Average",
    selector: (cell: TableData) => cell.classAverage,
  },
];

interface StudentResultProp {
 subjectResult: SubjectResult[]
 attendanceStats?: AttendanceStatistics
 cumulativeResult?:CumulativeResultStats
 resultSummary?:ResultSummary
 classLevelId: string
 studentId:string
 isLoading:boolean
 classDisplayName:string
 resultId:string
}

const StudentResult:FC<StudentResultProp> = ({subjectResult,attendanceStats,cumulativeResult,resultSummary,classLevelId,studentId,isLoading,resultId,classDisplayName}) => {
  const { downloadAsCSV } = useDocumentDownload();

  const headers = ["Subject", "CA(40)", "Exam(60)", "Total(100)", "Grade", "Class Position", "Remark", "Class Average"];

   const rows: TableData[] = useMemo(
    () =>
      subjectResult.map((sr) => ({
        subject:      sr.subject,
        CA:           sr.ca?.toString()               ?? "0",
        exam:         sr.exam?.toString()             ?? "0",
        total:        sr.total.toString(),
        grade:        sr.grade,
        classPosition: sr.classPosition               ?? "-",
        remark:        sr.remark                      ?? "-",
        classAverage:  sr.classAvg?.toString() ?? "-",
      })),
    [subjectResult]
  );

  return (
    <div>
       <div className="flex justify-between items-center mb-6">
        <h3 className=" font-bold text-lg tracking-[0%] text-black">Subject Result</h3>
        <div className="flex gap-3">
          <DisapproveResult adminReviewStudentResult classDisplayName={classDisplayName} resultId={resultId} />
          <ApproveResult adminReviewStudentResult resultId={resultId} classDisplayName={classDisplayName} />
        </div>
      </div>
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
          <Button onClick={() => downloadAsCSV(rows, column, "studentResults")} className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
            <ImportCurve size="16" color="#094989" />
            Download term report card
          </Button>
        </div>
      </div>
      <div className="">
        {subjectResult?.length ? <Table columns={column} data={rows} customStyles={customStyles} /> : <NoResultsYet headers={headers} isLoading={isLoading} />}
        <div className="border border-t-0 rounded-b-[10px]">
          <StudentResultStats attendanceStats={attendanceStats} cummulativeResult={cumulativeResult} resultSummary={resultSummary} />
        </div>
      </div>
      <div>
        <AdminStudentAttributes classLevelId={classLevelId} studentId={studentId} />
        <Remarks classLevelId={classLevelId} studentId={studentId} />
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
