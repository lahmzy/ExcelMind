"use client";
import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowRight2, Message, SearchNormal } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { TableColumn } from "react-data-table-component";

type TableContent = {
  student: string;
  studentProfile: string;
  studentEmail: string;
  status: string;
  lastUpdated: number;
  score: string;
};

const columns: TableColumn<TableContent>[] = [
  {
    name: "Student",
    selector: (row: TableContent) => row.student,
    cell: (row: TableContent) => (
      <div className="flex items-center gap-[8px]">
        <Image src={row.studentProfile} alt="profile" width={40} height={40} className="size-6 rounded-full" />
        <div>
          <h2 className="font-medium text-lg text-black leading-[18.9px]">{row.student}</h2>
          <p className="font-medium text-sm text-grey-500">{row.studentEmail}</p>
        </div>
      </div>
    ),
  },
  {
    name: "Results Status",
    selector: (row: TableContent) => row.status,
    cell: (row: TableContent) => (
      <div>
        <h2 className="text-lg font-semibold text-[#4BB543]">{row.status}</h2>
      </div>
    ),
  },
  {
    name: "Score",
    selector: (row: TableContent) => row.score,
    cell: (row: TableContent) => <p className="text-lg font-semibold text-black">{row.score}</p>,
  },
  {
    name: "",
    selector: (row: TableContent) => row.status,
    cell: (row: TableContent) => (
      <div className="w-full flex">
        <Link
          href="/admin/academic/result-management/class-result/1234"
          className="ml-auto text-center flex items-center gap-1 text-xs font-bold text-primary-blue-200 py-[10px] px-4 rounded-[5px] bg-white"
        >
          <span>Review</span>
          <ArrowRight2 size={16} color="#107FEF" fontWeight={700} fontSize="500px" />
        </Link>
      </div>
    ),
    sortable: true,
  },
];

const tableData = [
  {
    student: "Janet Doe",
    studentProfile: "/images/user.png",
    status: "SUBMITTED",
    lastUpdated: Date.now(),
    studentEmail: "janetdoe@gmail.com",
    score: "10/20",
  },
  {
    student: "Jacob Doe",
    studentProfile: "/images/user.png",
    status: "SUBMITTED",
    lastUpdated: Date.now(),
    studentEmail: "jacobdoe@gmail.com",
    score: "10/20",
  },
];
const SubmissionTable = () => {
  const [value, setValue] = useState("j-1");
  return (
    <div>
      {/* search */}
      <div className="flex justify-between gap-6 mb-4">
        <div className="flex gap-4">
          <div className="flex items-center w-full max-w-sm border border-gray-200 rounded-md px-3 py-2 xl:min-w-[347px]">
            <SearchNormal size={18} color="#8999A9" />
            <input
              type="text"
              placeholder="Search subject"
              className="ml-2 w-full bg-transparent text-gray-600 placeholder-gray-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <CustomSelect label="Grade" options={[{ label: "All", value: "all" }]} />
        </div>
      </div>
      <div>
        <Table columns={columns} data={tableData} />
      </div>
    </div>
  );
};

export default SubmissionTable;
