"use client";

import Table from "@/components/datatable/Table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Rank } from "iconsax-react";
import Image from "next/image";
import React from "react";
import { TableColumn } from "react-data-table-component";

interface Props {
  position: number;
  studentName: string;
  totalScore: string;
  image: string;
}

const tableData = [
  {
    position: "1st",
    studentName: "Dennis Bergkamp",
    totalScore: "87",
    image: "/images/user.png",
  },
];
type TableType = (typeof tableData)[0];

const columns: TableColumn<TableType>[] = [
  {
    name: "Student",
    selector: (row: TableType) => row.studentName,
    cell: (row: TableType) => (
      <div className="flex items-center gap-3">
        <Image src={row.image} alt="profile" width={32} height={32} className="size-8 rounded-full object-cover object-top" />
        <p className="font-bold text-sm tracking-[0%] text-black leading-[18.9px]">{row.studentName}</p>
      </div>
    ),
  },
  {
    name: "Overall Score",
    selector: (row: TableType) => row.totalScore,
    center: true,
    cell: (row: TableType) => <p className="text-center w-full">{row.totalScore}%</p>,
  },
  {
    name: "Position in class",
    selector: (row: TableType) => row.position,
    center: true,
    cell: (row: TableType) => (
      <div className="flex gap-[5px]">
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
        <span className="font-bold text-sm text-black">{row.position}</span>
        <Image src="/icons/trophy.png" width={18} height={18} className="size-[18px]" alt="trophy" />
      </div>
    ),
  },
];

const ClassLeaderboard = ({ parentClass }: { parentClass?: string }) => {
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
          <Table columns={columns} data={[...tableData, ...tableData]} customStyles={customStyles} />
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
      color: "#5A5A5A",
    },
    draggingStyle: {
      cursor: "move",
    },
  },
};

export default ClassLeaderboard;
