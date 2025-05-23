"use client";
import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import CustomRadio from "@/components/tab-like-radio-button/CustomRadio";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ArrowRight2, Message } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import { TableColumn } from "react-data-table-component";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";

const classList = [
  { label: "All", value: "all" },
  { label: "Class 1", value: "class-1" },
  { label: "Class 2", value: "class-2" },
  { label: "Class 3", value: "class-3" },
  { label: "Class 4", value: "class-4" },
  { label: "Class 5", value: "class-5" },
  { label: "Class 6", value: "class-6" },
];
const termsList = [
  { label: "Term 1", value: "term-1" },
  { label: "Term 2", value: "term-2" },
];

export const resultStatusOptions = [
  { label: "All", value: "ALL" },
  { label: "Approved", value: "APPROVED" },
  { label: "Pending Review", value: "PENDING_REVIEW" },
  { label: "Pending Approval", value: "PENDING_APPROVAL"},
  { label: "No submission", value: "NO_SUBMISSION" },
];

const data = [
  { label: "Junior Secondary School", value: "j-1" },
  { label: "Senior Secondary School", value: "s-2" },
];

type TableContent = {
  class: string;
  total: number;
  teacher: string;
  teacherProfile: string;
  status: string;
  lastUpdated: number;
};

const columns: TableColumn<TableContent>[] = [
  {
    name: "Class",
    selector: (row: TableContent) => row.class,
    cell: (row: TableContent) => <p className="font-bold text-sm text-black">{row.class}</p>,
    sortable: true,
  },
  {
    name: "Total Students",
    selector: (row: TableContent) => row.total,
    cell: (row: TableContent) => <p className="font-medium text-sm text-grey-500">{row.total}</p>,
    sortable: true,
  },
  {
    name: "Class Teacher",
    selector: (row: TableContent) => row.teacher,
    cell: (row: TableContent) => (
      <div className="flex items-center gap-[5px]">
        <Image src={row.teacherProfile} alt="profile" width={24} height={24} className="size-6 rounded-full" />
        <p className="font-medium text-sm text-black leading-[18.9px]">{row.teacher}</p>
      </div>
    ),
    sortable: true,
  },
  {
    name: "Results Status",
    selector: (row: TableContent) => row.status,
    cell: (row: TableContent) => <StatusBadge title={row.status} />,
    sortable: true,
  },
  {
    name: "Last Updated",
    cell: (row: TableContent) => (
      <p className="font-medium text-sm text-grey-500 border-grey-200 w-full border-r">
        {moment(row.lastUpdated).format("MMM DD YYYY. HH:mm A")}
      </p>
    ),
    sortable: true,
  },
  {
    name: "",
    selector: (row: TableContent) => row.status,
    cell: (row: TableContent) =>
      row.status === "Approved" || row.status === "Pending Review" ? (
        <div className="w-full flex">
          <Link
            href="/admin/academic/result-management/class-result/1234"
            className="ml-auto text-center flex items-center gap-1 text-xs font-bold text-primary-blue-200 py-[10px] px-4 rounded-[5px] bg-white"
          >
            <span>View result</span>
            <ArrowRight2 size={16} color="#107FEF" fontWeight={700} fontSize="500px" />
          </Link>
        </div>
      ) : row.status === "No Submission" || row.status === "Awaiting Feedback" ? (
        <div className="ml-auto text-center flex items-center gap-1 text-xs font-bold text-primary-blue-200 py-[10px] px-4 rounded-[5px] bg-white">
          <span className="whitespace-nowrap">Message Class Teacher</span>
          <Message size={16} color="#107FEF" fontWeight={700} fontSize="500px" />
        </div>
      ) : (
        ""
      ),
    sortable: true,
  },
];

const tableData = [
  {
    class: "JSS1-GOLD",
    total: 30,
    teacher: "Janet Doe",
    teacherProfile: "/images/user.png",
    status: "Approved",
    lastUpdated: Date.now(),
  },
  {
    class: "JSS1-SILVER",
    total: 30,
    teacher: "Jacob Doe",
    teacherProfile: "/images/user.png",
    status: "Pending Review",
    lastUpdated: Date.now(),
  },
  {
    class: "JSS1-BRONZE",
    total: 30,
    teacher: "Jacob Jones",
    teacherProfile: "/images/user.png",
    status: "No Submission",
    lastUpdated: Date.now(),
  },
  {
    class: "JSS1-DIAMOND",
    total: 30,
    teacher: "John Jones",
    teacherProfile: "/images/user.png",
    status: "Awaiting Feedback",
    lastUpdated: Date.now(),
  },
];
const ClassResultTable = () => {
  const [value, setValue] = useState("j-1");

  const {classesWithArms} = useClassWithArms()

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));
  return (
    <div>
      <div className="flex gap-4 items-center mb-4">
        {/* <CustomRadio value={value} setValue={setValue} data={data} /> */}
        <div className="flex gap-4">
          <CustomSelect label="Class: " options={[{label:"All",value:"all"},...transformedArms]} />
          <CustomSelect label="Result Status: " options={resultStatusOptions}/>
        </div>
      </div>
      <div>
        <Table columns={columns} data={tableData} />
      </div>
    </div>
  );
};
function StatusBadge({ title }: { title: string }) {
  function generateColor(title: string) {
    if (title) {
      switch (title.toLowerCase()) {
        case "approved":
          return "bg-[#4BB54333] text-success-green hover:bg-[#4BB54333]";
        case "pending review":
          return "bg-[#F8A60A33] text-warning-yellow hover:bg-[#F8A60A33]";
        case "no submission":
          return "bg-[#DB4A3533] text-error-red hover:bg-[#DB4A3533]";
        case "awaiting feedback":
          return "border border-warning-yellow bg-white text-warning-yellow hover:bg-transparent";

        default:
          break;
      }
    }
    return "";
  }
  return (
    <Badge
      className={cn(
        "py-1 px-[14.5px] rounded-[5px] min-w-[130px] text-center flex justify-center font-medium text-sm",
        generateColor(title),
      )}
    >
      {title}
    </Badge>
  );
}
export default ClassResultTable;
