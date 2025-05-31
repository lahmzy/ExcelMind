"use client";
import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { ClassResultItem } from "@/hooks/graphql/queries/admin/result-management/useAdminGetClassResults";
import useClassWithArms from "@/hooks/graphql/queries/admin/useClassWithArms";
import { cn, humanizeEnum } from "@/lib/utils";
import { ArrowRight2, Message } from "iconsax-react";
import moment from "moment";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { FC, useState } from "react";
import { TableColumn } from "react-data-table-component";
import teacherAvatar from "../../../../../public/images/johson.png";
import NoResultsYet from "./student/NoResultsYet";

export const resultStatusOptions = [
  { label: "All", value: "all" },
  { label: "Approved", value: "APPROVED" },
  { label: "Pending Review", value: "PENDING_REVIEW" },
  { label: "Pending Approval", value: "PENDING_APPROVAL" },
  { label: "No submission", value: "NO_SUBMISSION" },
];

function transformClassResultItems(items: ClassResultItem[]): TableContent[] {
  return items.map((item) => ({
    id: item.id,
    className: item.className,
    teacherName: item.classTeacher.fullName,
    teacherAvatarUrl: item.classTeacher.avatarUrl || teacherAvatar,
    resultStatus: item.resultStatus,
    totalStudents: item.totalStudents,
    lastUpdated: item.lastUpdated,
  }));
}

type TableContent = {
  id: string;
  className: string;
  teacherName: string;
  teacherAvatarUrl: string | StaticImageData;
  resultStatus: string;
  totalStudents: number;
  lastUpdated: string; // ISO date string format, e.g. "2025-05-26T10:30:00Z"
};

const columns: TableColumn<TableContent>[] = [
  {
    name: "Class",
    selector: (row: TableContent) => row.className,
    cell: (row: TableContent) => <p className="font-bold text-sm text-black">{row.className}</p>,
    sortable: true,
  },
  {
    name: "Total Students",
    selector: (row: TableContent) => row.totalStudents,
    cell: (row: TableContent) => <p className="font-medium text-sm text-grey-500">{row.totalStudents}</p>,
    sortable: true,
  },
  {
    name: "Class Teacher",
    selector: (row: TableContent) => row.teacherName,
    cell: (row: TableContent) => (
      <div className="flex items-center gap-[5px]">
        <Image src={teacherAvatar} alt="profile" width={24} height={24} className="size-6" />
        <p className="font-medium text-sm text-black whitespace-nowrap leading-[18.9px]">{row.teacherName}</p>
      </div>
    ),
    sortable: true,
  },
  {
    name: "Results Status",
    selector: (row: TableContent) => row.resultStatus,
    cell: (row: TableContent) => <StatusBadge title={row.resultStatus} />,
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
    selector: (row: TableContent) => row.resultStatus,
    cell: (row: TableContent) =>
      row.resultStatus === "APPROVED" || row.resultStatus === "PENDING_REVIEW" ? (
        <div className="w-full flex">
          <Link
            href={`/admin/academic/result-management/class-result/${row.id}`}
            className="ml-auto text-center flex items-center gap-1 text-xs font-bold text-primary-blue-200 py-[10px] px-4 rounded-[5px] bg-white"
          >
            <span>View result</span>
            <ArrowRight2 size={16} color="#107FEF" fontWeight={700} fontSize="500px" />
          </Link>
        </div>
      ) : row.resultStatus === "NO_SUBMISSION" || row.resultStatus === "AWAITING_FEEDBACK" ? (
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

interface ClassResultTableProps {
  termId?: string;
  classResultItem: ClassResultItem[];
  handleFilterOptions: (name: "classLevelId" | "resultStatus", value: string) => void;
  isLoading?: boolean;
}

const ClassResultTable: FC<ClassResultTableProps> = ({ handleFilterOptions, classResultItem, isLoading }) => {
  const [value, setValue] = useState("j-1");

  const { classesWithArms } = useClassWithArms();

  const transformedArms = classesWithArms?.map((item) => ({
    value: item.armId,
    label: `${item.armTitle}`,
  }));

  const rows = transformClassResultItems(classResultItem);
  const headers = ["Class", "Total Students", "Class Teacher", "Results Status", "Last Updated"];

  return (
    <div>
      <div className="flex gap-4 items-center mb-4">
        {/* <CustomRadio value={value} setValue={setValue} data={data} /> */}
        <div className="flex gap-4">
          <CustomSelect
            label="Class: "
            options={[{ label: "All", value: "all" }, ...transformedArms]}
            onChange={(e) => handleFilterOptions("classLevelId", e.target.value)}
          />
          <CustomSelect
            label="Result Status: "
            options={resultStatusOptions}
            onChange={(e) => handleFilterOptions("resultStatus", e.target.value)}
          />
        </div>
      </div>
      <div>
        {rows?.length ? <Table columns={columns} data={rows} /> : <NoResultsYet headers={headers} isLoading={isLoading} />}
      </div>
    </div>
  );
};

export function StatusBadge({ title }: { title: string }) {
  function generateColor(title: string) {
    if (title) {
      switch (title) {
        case "APPROVED":
          return "bg-[#4BB54333] text-success-green hover:bg-[#4BB54333]";
        case "PENDING_REVIEW":
          return "bg-[#F8A60A33] text-warning-yellow hover:bg-[#F8A60A33]";
        case "NO_SUBMISSION":
          return "bg-[#DB4A3533] text-error-red hover:bg-[#DB4A3533]";
        case "REJECTED":
          return "bg-[#DB4A3533] text-error-red hover:bg-[#DB4A3533]";
        case "AWAITING_FEEDBACK":
          return "border border-warning-yellow bg-white text-warning-yellow hover:bg-transparent";
          case "Fail":
          return "bg-[#DB4A3533] text-error-red hover:bg-[#DB4A3533]";

        default:
          break;
      }
    }
    return "";
  }
  return (
    <Badge
      className={cn(
        "py-1 px-[14.5px] rounded-[5px] min-w-[130px] whitespace-nowrap text-center flex justify-center font-medium text-sm",
        generateColor(title),
      )}
    >
      {humanizeEnum(title)}
    </Badge>
  );
}
export default ClassResultTable;
