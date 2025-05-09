"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import { ImportCurve, More, SearchNormal } from "iconsax-react";
import Image from "next/image";
import React from "react";
import { TableColumn } from "react-data-table-component";
import ApproveResult from "./ApproveResult";
import DisapproveResult from "./DisapproveResult";


type TableData = {
  mathematics: string;
  english: string;
  socialStudies: string;
  totalScore: string;
  grade: string;
  position: string;
  remark: string;
  studentName: string;
  profileImage: string;
};

const tableData: TableData[] = [
  {
    mathematics: "20/25",
    english: "20/25",
    socialStudies: "20/25",
    grade: "A+",
    profileImage: "/images/user.png",
    position: "1 of 30",
    remark: "Excellent",
    studentName: "Jakub Jacobson",
    totalScore: "75/100",
  },
  {
    mathematics: "20/25",
    english: "20/25",
    socialStudies: "20/25",
    grade: "A+",
    profileImage: "/images/user.png",
    position: "1 of 30",
    remark: "Excellent",
    studentName: "Jakub Jacobson",
    totalScore: "75/100",
  },
  {
    mathematics: "20/25",
    english: "20/25",
    socialStudies: "20/25",
    grade: "A+",
    profileImage: "/images/user.png",
    position: "1 of 30",
    remark: "Excellent",
    studentName: "Jakub Jacobson",
    totalScore: "75/100",
  },
];

const column: TableColumn<TableData>[] = [
  {
    name: "",
    cell: (cell: TableData, i) => <More size={16} color="#107FEF" />,
    width: "50px",
    grow: 0,
  },
  {
    name: "Student",
    selector: (cell: TableData) => cell.studentName,
    cell: (cell: TableData, i) => (
      <div className="flex items-center gap-[5px]">
        <Image src={cell.profileImage} alt="profile" width={44} height={44} className="size-[44px] rounded-full" />
        <p className="font-medium text-base text-black leading-[21.6px]">{cell.studentName}</p>
      </div>
    ),
  },
  {
    name: "Overall score",
    selector: (cell: TableData) => cell.totalScore,
  },
  {
    name: "Grade",
    selector: (cell: TableData) => cell.grade,
    grow: 0,
  },
  {
    name: "Remark",
    selector: (cell: TableData) => cell.remark,
    cell: (cell: TableData) => (
      <Badge className="rounded-[5px] bg-primary-light-blue-100 text-primary-light-blue-300 hover:bg-primary-light-blue-100 text-xs font-medium">
        {cell.remark}
      </Badge>
    ),
  },
  {
    name: "Class position",
    selector: (cell: TableData) => cell.position,
  },
  {
    name: "Mathematics",
    selector: (cell: TableData) => cell.mathematics,
    center: true,
  },
  {
    name: "English",
    selector: (cell: TableData) => cell.english,
    center: true,
  },
  {
    name: "Social Studies",
    selector: (cell: TableData) => cell.socialStudies,
    center: true,
  },
];

const ClassStudentsResult = () => {
  const { downloadAsCSV } = useDocumentDownload();
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className=" font-bold text-lg tracking-[0%] text-black">Subject Result</h3>
        <div className="flex gap-3">
          <DisapproveResult />
          <ApproveResult />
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
          <Button
            onClick={() => downloadAsCSV(tableData, column.slice(1), "studentClassResults")}
            className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center"
          >
            <ImportCurve size="16" color="#094989" />
            Download term report card
          </Button>
        </div>
      </div>
      <div className="two-theme-table">
        <Table columns={column} data={tableData} customStyles={customStyles} />
      </div>
    </div>
  );
};

export default ClassStudentsResult;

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
  // headCells: {
  //   style: (column: any) => {
  //     return {
  //       borderTopLeftRadius: column?.["data-column-id"] < 7 ? 9 : 0,
  //       backgroundColor: column?.["data-column-id"] < 7 ? "#DBE5F0" : "#F2F5F8",
  //     };
  //   },
  // },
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
