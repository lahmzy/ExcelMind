"use client";

import Table from "@/components/datatable/Table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rank } from "iconsax-react";
import Image from "next/image";
import React, { FC } from "react";
import { TableColumn } from "react-data-table-component";
import { AssessmentResultSummary, ClassLevelResult } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { StudentUserType } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import { AssessmentResultStatus } from "@/hooks/graphql/queries/teacher/useTeacherGetStudentResult";
import jacob from "../../../../../public/images/jacobJones.png"
import { leaderBoardmockData } from "./teacher/teacherData";
import { getOrdinalSuffix } from "@/lib/utils";
import NoResultsYet from "./student/NoResultsYet";

function transformLeaderboard(
  classLeaderBoard: ClassLevelResult[]
): TableData[] {
  return classLeaderBoard.map((entry) => ({
    id: entry.student?.id,
    classPosition: entry.classPosition,
    overallScore: entry.overallScore,
    student: entry.student,
    totalSubjectsTaken: entry.totalSubjectsTaken,
  }));
}

type TableData = {
  id: string;
  classPosition: number;
  overallScore: number;
  student: StudentUserType;
  totalSubjectsTaken?: number;
};

const tableData = [
  
];



const columns: TableColumn<TableData>[] = [
  {
    name: "Student",
    selector: (row: TableData) => row.id,
    cell: (row: TableData) => (
      <div className="flex items-center gap-3">
        <Image src={row.student?.avatarUrl || jacob} alt="profile" width={32} height={32} className="size-8 rounded-full object-cover object-top" />
        <p className="font-bold text-sm tracking-[0%] leading-[18.9px]">{`${row.student?.firstName||""} ${row.student?.lastName||""}`}</p>
      </div>
    ),
  },
  {
    name: "Overall Score",
    selector: (row: TableData) => row.overallScore,
    center: true,
    cell: (row: TableData) => <p className="text-center w-full">{row.overallScore}%</p>,
  },
  {
    name: "Position in class",
    selector: (row: TableData) => row.classPosition,
    center: true,
    cell: (row: TableData) => (
      <div className="flex gap-[5px]">
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
        <span className="font-bold text-sm ">{getOrdinalSuffix(row.classPosition)}</span>
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
      </div>
    ),
  },
];

interface ClassLeaderboard {
 parentClass?: string
 studentId?:string 
 classLeaderBoard?: ClassLevelResult []
 isLoading:boolean
}


const ClassLeaderboard:FC<ClassLeaderboard> = ({ parentClass,studentId,classLeaderBoard,isLoading}) => {

const highlightStyle = {
  when: (row: TableData) => row.id === studentId,
  style: {
    backgroundColor: "#354BA7",
    color:"#ffffff"
  },
};

const headers = ["Student","Overall Score","Position In Class"]

  return (
    <Card className={`max-w-[604px] border-none rounded-[20px] ${parentClass}`}>
      <CardHeader>
        <div className="flex gap-4">
          <Rank size={24} color="#F29E0D" />
          <CardTitle className="font-bold text-lg text-black tracking-[0%]">Class Leaderboard</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div>
         {classLeaderBoard?.length ? <Table columns={columns} data={transformLeaderboard(classLeaderBoard)} customStyles={customStyles} conditionalRowStyles={[highlightStyle]} /> : <NoResultsYet headers={headers} isLoading={isLoading} />}
        </div>
      </CardContent>
    </Card>
  );
};

const customStyles = {
  headRow: {
    style: {
      background: "#FBE4BB",
    },
  },

  headCells: {
    style: {
      paddingLeft: "24px",
      paddingRight: "24px",
      color: "#000000",
    },
    draggingStyle: {
      cursor: "move",
    },
  },
};

export default ClassLeaderboard;
