"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import { toCamelCase } from "@/lib/utils";
import { ImportCurve, More, SearchNormal } from "iconsax-react";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import ApproveResult from "./ApproveResult";
import DisapproveResult from "./DisapproveResult";
import NoResultsYet from "./student/NoResultsYet";

const ClassStudentsResult = () => {
  const { data: schoolSubjects } = useSchoolSubjects();

  const subjectNames = schoolSubjects?.map((s) => s.subjectName) ?? [];

  type BaseRow = {
    totalScore: string;
    grade: string;
    position: string;
    remark: string;
    studentName: string;
    profileImage: string;
  };

  type TableData = BaseRow & Record<string, string>;

  const tableData: TableData[] = [
    {
      mathematics: "20/25",
      englishLanguage: "20/25",
      socialStudies: "20/25",
      physics: "18/25",
      chemistry: "18/25",
      biology: "18/25",
      frenchLanguage: "18/25",
      basicScience: "18/25",
      ict: "18/25",
      grade: "A+",
      profileImage: "/images/user.png",
      position: "1 of 30",
      remark: "Excellent",
      studentName: "Jakub Jacobson",
      totalScore: "75/100",
    },
    {
      mathematics: "20/25",
      englishLanguage: "20/25",
      socialStudies: "20/25",
      physics: "18/25",
      chemistry: "18/25",
      biology: "18/25",
      frenchLanguage: "18/25",
      basicScience: "18/25",
      ict: "18/25",
      grade: "A+",
      profileImage: "/images/user.png",
      position: "1 of 30",
      remark: "Excellent",
      studentName: "Jakub Jacobson",
      totalScore: "75/100",
    },
    {
      mathematics: "20/25",
      englishLanguage: "20/25",
      socialStudies: "20/25",
      physics: "18/25",
      chemistry: "18/25",
      biology: "18/25",
      frenchLanguage: "18/25",
      basicScience: "18/25",
      ict: "18/25",
      grade: "A+",
      profileImage: "/images/user.png",
      position: "1 of 30",
      remark: "Excellent",
      studentName: "Jakub Jacobson",
      totalScore: "75/100",
    },
  ];

  const fixedCols: TableColumn<TableData>[] = [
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
        <div className="flex items-center gap-[5px] min-w-[150px]">
          <Image src={cell.profileImage} alt="profile" width={44} height={44} className="size-[44px] rounded-full" />
          <p className="font-medium text-base text-black leading-[21.6px]">{cell.studentName}</p>
        </div>
      ),
    },
    {
      name: "Overall score",
      selector: (cell: TableData) => cell.totalScore,
      center: true,
    },
    {
      name: "Grade",
      selector: (cell: TableData) => cell.grade,
      grow: 0,
    },
    {
      name: "Remark",
      selector: (cell: TableData) => cell.remark,
      center: true,
      cell: (cell: TableData) => (
        <Badge className="rounded-[5px] bg-primary-light-blue-100 text-primary-light-blue-300 hover:bg-primary-light-blue-100 text-xs font-medium">
          {cell.remark}
        </Badge>
      ),
    },
    {
      name: "Class position",
      selector: (cell: TableData) => cell.position,
      cell: (cell: TableData) => (
        <div className="flex items-center gap-[5px]">
          <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
          <span className="font-bold text-sm ">{1}</span>
          <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
        </div>
      ),
      center: true,
    },
    // {
    //   name: "Mathematics",
    //   selector: (cell: TableData) => cell.mathematics,
    //   center: true,
    // },
    // {
    //   name: "English",
    //   selector: (cell: TableData) => cell.english,
    //   center: true,
    // },
    // {
    //   name: "Social Studies",
    //   selector: (cell: TableData) => cell.socialStudies,
    //   center: true,
    // },
  ];

  const subjectCols: TableColumn<TableData>[] = subjectNames.map((name) => {
    const camelName = toCamelCase(name);
    return {
      name,
      selector: (r: TableData) => r[camelName],
      center: true,
    };
  });

  const columns = [...fixedCols, ...subjectCols];

  const { downloadAsCSV } = useDocumentDownload();
  const headers = ["Student", "Overall score", "Grade", "Remark", "Class position"];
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
            onClick={() => downloadAsCSV(tableData, columns.slice(1), "studentClassResults")}
            className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center"
          >
            <ImportCurve size="16" color="#094989" />
            Download term report card
          </Button>
        </div>
      </div>
      <div className="two-theme-table">
        {tableData?.length ? (
          <Table columns={columns} data={tableData} customStyles={customStyles} />
        ) : (
          <NoResultsYet headers={headers} />
        )}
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
