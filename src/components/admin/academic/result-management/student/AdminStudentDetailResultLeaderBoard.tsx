"use client";

import React, { FC } from "react";
import Image from "next/image";
import Table from "@/components/datatable/Table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TableColumn } from "react-data-table-component";
import { getOrdinalSuffix } from "@/lib/utils";
import { Rank } from "iconsax-react";
import jacob from "../../../../../../public/images/jacobJones.png";

export interface LeaderboardEntry {
  studentId:    string;
  studentName:  string;
  overallScore: number;
  position:     number;
  avatarUrl?:   string;     // optional, falls back to jacob
}

interface AdminStudentDetailResultLeaderboardProps {
  parentClass?: string;
  studentId?:   string;       // to highlight the current student
  entries:      LeaderboardEntry[];
}

type TableData = LeaderboardEntry;

const columns: TableColumn<TableData>[] = [
  {
    name: "Student",
    selector: (row) => row.studentId,
    cell: (row) => (
      <div className="flex items-center gap-3">
        <Image
          src={row.avatarUrl || jacob}
          alt="profile"
          width={32}
          height={32}
          className="size-8 rounded-full object-cover object-top"
        />
        <p className="font-bold text-sm tracking-[0%] leading-[18.9px]">
          {row.studentName}
        </p>
      </div>
    ),
  },
  {
    name: "Overall Score",
    selector: (row) => row.overallScore,
    center: true,
    cell: (row) => (
      <p className="text-center w-full">{row.overallScore}%</p>
    ),
  },
  {
    name: "Position in class",
    selector: (row) => row.position,
    center: true,
    cell: (row) => (
      <div className="flex gap-[5px] items-center">
        <Image
          src="/icons/trophy.png"
          width={18}
          height={18}
          className="size-[18px]"
          alt="trophy"
        />
        <span className="font-bold text-sm">
          {getOrdinalSuffix(row.position)}
        </span>
        <Image
          src="/icons/trophy.png"
          width={18}
          height={18}
          className="size-[18px]"
          alt="trophy"
        />
      </div>
    ),
  },
];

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

const AdminStudentDetailResultLeaderboard: FC<AdminStudentDetailResultLeaderboardProps> = ({
  parentClass = "",
  studentId,
  entries,
}) => {
  const highlightStyle = {
    when: (row: TableData) => row.studentId === studentId,
    style: {
      backgroundColor: "#354BA7",
      color: "#ffffff",
    },
  };

  return (
    <Card className={`max-w-[604px] border-none rounded-[20px] ${parentClass}`}>
      <CardHeader>
        <div className="flex items-center gap-4">
          <Rank size={24} color="#F29E0D" />
          <CardTitle className="font-bold text-lg text-black">
            Class Leaderboard
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table
          columns={columns}
          data={entries}
          customStyles={customStyles}
          conditionalRowStyles={[highlightStyle]}
        />
      </CardContent>
    </Card>
  );
};

export default AdminStudentDetailResultLeaderboard;
