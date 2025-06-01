"use client";
import { FC } from "react";
import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useSchoolSubjects } from "@/hooks/graphql/queries/admin/useSchoolSubjects";
import useDocumentDownload from "@/hooks/useDocumentDownload";
import { getOrdinalSuffix, toCamelCase } from "@/lib/utils";
import { ImportCurve, More, SearchNormal } from "iconsax-react";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import ApproveResult from "./ApproveResult";
import DisapproveResult from "./DisapproveResult";
import NoResultsYet from "./student/NoResultsYet";
import { StudentClassResult } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResultDetail";
import { useMemo } from "react";
import jacob from "../../../../../public/images/jacobJones.png"

interface ClassStudentsResultProp {
 studentClassResult: StudentClassResult []
 classDisplayName:string
 classLevelId:string
 isLoading?:boolean
}

const ClassStudentsResult:FC<ClassStudentsResultProp> = ({studentClassResult,classDisplayName,classLevelId,isLoading}) => {

 //  full list of subjects from backend data:
  const subjectList = useMemo(() => {
    const all = studentClassResult.flatMap((s) =>
      s.subjectScores.map((ss) => ss.subject)
    );
    return Array.from(new Set(all));
  }, [studentClassResult]);


  
  // building subject columns dynamically:
  const subjectCols: TableColumn<TableData>[] = subjectList.map((name) => {
    const key = toCamelCase(name);
    return {
      name,
      selector: (r: TableData) => r[key],
      center: true,
    };
  });


  type BaseRow = {
    totalScore: string;
    grade: string;
    position: number;
    remark: string;
    studentName: string;
    profileImage: string;
  };

  type TableData = BaseRow & Record<string, string|number>;

   const tableData: TableData[] = studentClassResult.map((stu) => {
    // start with the base info
    const base: BaseRow = {
      studentName: stu.student.fullName,
      profileImage: stu.student.avatarUrl || "",
      totalScore: `${stu.overallScore}%`,
      grade: stu.grade,
      remark: stu.remark,
      position: stu.classPosition,
    };

    // now append each subject’s display string
    const subjects: Record<string, string> = {};
    for (const subj of stu.subjectScores) {
      const key = toCamelCase(subj.subject);
      const max = subj.maxScore ?? subj.caScore + subj.examScore;
      subjects[key] = `${subj.totalScore}/${max}`;
    }

    // ensure every column exists (missing ones stay empty)
    for (const name of subjectList) {
      const key = toCamelCase(name);
      if (!(key in subjects)) subjects[key] = "";
    }

    return { ...base, ...subjects };
  });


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
          <Image src={cell.profileImage || jacob} alt="profile" width={44} height={44} className="size-[44px] rounded-full" />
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
        <Badge className="rounded-[5px] flex justify-center bg-primary-light-blue-100 text-primary-light-blue-300 hover:bg-primary-light-blue-100 text-xs font-medium min-w-[80px]">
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
          <span className="font-bold text-sm ">{getOrdinalSuffix(cell.position)}</span>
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


  const columns = [...fixedCols, ...subjectCols];

  const { downloadAsCSV } = useDocumentDownload();
  const headers = ["Student", "Overall score", "Grade", "Remark", "Class position"];
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h3 className=" font-bold text-lg tracking-[0%] text-black">Subject Result</h3>
        <div className="flex gap-3">
          <DisapproveResult classDisplayName={classDisplayName} classLevelId={classLevelId} />
          <ApproveResult classLevelId={classLevelId} classDisplayName={classDisplayName} />
        </div>
      </div>
      <div className="flex justify-between gap-6 mb-4">
        <div className="flex gap-3">
          <CustomSelect label="Grade" options={[{ label: "All", value: "all" }]} />
          <CustomSelect label="Subject" options={[{ label: "All", value: "all" }]} />
        </div>
        {/* <div className="flex gap-4">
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
        </div> */}
      </div>
      <div className="two-theme-table">
        {tableData?.length ? (
          <Table columns={columns} data={tableData} customStyles={customStyles} />
        ) : (
          <NoResultsYet headers={headers} isLoading={isLoading} />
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
