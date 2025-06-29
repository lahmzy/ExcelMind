"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { fontSize, fontWeight } from "@mui/system";
import { Activity, Document, ExportSquare, PresentionChart, SearchNormal, UserAdd } from "iconsax-react";
import Image from "next/image";
import Link from "next/link";
import DataTable, { TableColumn } from "react-data-table-component";
import LeaveStatistics from "./LeaveStatistics";
import LeaveSummary from "./LeaveSummary";
import { LeaveTableMenu } from "./LeaveTableMenu";

const tempData = [
  {
    fullName: "Jacob Jones",
    image: "/images/jacobJones.png",
    position: "Security",
    leaveType: "Maternity Leave",
    startDate: "23 Jan 2024",
    endDate: "22 Feb 2024",
    Reason: "Childbirth",
    attachment: "",
    status: "Pending",
  },
];

type TableDataType = (typeof tempData)[0];

const LeaveManagementMain = () => {
  const columns: TableColumn<TableDataType>[] = [
    {
      name: "Staff Name",
      selector: (row: TableDataType) => row.fullName,
      cell: (row: TableDataType) => (
        <div className="flex gap-2">
          <Image src="/images/jacobJones.png" alt="image" width={24} height={24} className="size-6 rounded-full min-w-6" />
          <span className="font-bold text-sm text-black">Jacob Jone</span>
        </div>
      ),
    },
    {
      name: "Position",
      selector: (row: TableDataType) => row.position,
    },
    {
      name: "Leave Type",
      selector: (row: TableDataType) => row.leaveType,
    },
    {
      name: "Start and End Date",
      selector: (row: TableDataType) => row.startDate,
      cell: (row: TableDataType) => <p>{`${row.startDate} - ${row.endDate}`}</p>,
    },
    {
      name: "Reason",
      selector: (row: TableDataType) => row.Reason,
    },
    {
      name: "Attachment",
      selector: (row: TableDataType) => row.attachment,
      cell: (row: TableDataType) => (
        <Button className="flex items-center justify-center gap-1 text-primary-blue-300" variant="link">
          <Document name="" size={12} color="#107FEF" />
          <span>Sick Leave.pdf</span>
        </Button>
      ),
    },

    {
      name: "Status",
      selector: (row: TableDataType) => row.status,
    },
    {
      name: "",
      selector: (row: TableDataType) => row.status,
      cell: (row: TableDataType) => <LeaveTableMenu id={row.fullName} />,
    },
  ];
  return (
    <div className="space-y-8 pb-10">
      <div className="flex justify-end gap-3 ">
        <Button
          //   onClick={downloadCSV}
          className="bg-white text-primary-blue py-2.5 px-4 border  border-primary-blue-300 opacity-50 h-auto text-sm font-medium flex gap-[10px] rounded-[5px]"
        >
          <ExportSquare size={16} color="#094989" />
          Export Leave Report
        </Button>
        <Link
          href="/admin/academic/settings/manage-fees"
          className="bg-primary-blue-300 text-white py-2.5 px-4 h-auto text-sm font-medium flex gap-[10px] rounded-[5px]"
        >
          <UserAdd size={16} color="#FFF" />
          <span>Add Leave Request</span>
        </Link>
      </div>

      <section className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-4">
          <LeaveStatistics />
          <LeaveSummary />
        </div>
        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center justify-center">
              <CustomSelect
                label="Status"
                options={[
                  {
                    label: "All",
                    value: "all",
                  },
                ]}
              />
              <CustomSelect
                label="Department"
                options={[
                  {
                    label: "All",
                    value: "all",
                  },
                ]}
              />
            </div>
            <div className="">
              <div className="flex xl:w-[298px] items-center gap-2 px-4 py-2 border border-grey-200 rounded-[10px] ">
                <Input
                  placeholder="Search employees"
                  className="border-none outline-transparent focus-visible:ring-0 h-auto lg:py-1 px-0 lg:px-0 py-1 flex-1 bg-transparent placeholder:text-grey-400 text-black"
                />
                <SearchNormal size={16} color="#8999A9" />
              </div>
            </div>
          </div>
          <DataTable
            columns={columns}
            data={tempData || []}
            responsive
            fixedHeader
            fixedHeaderScrollHeight="408px"
            customStyles={customStyles}
            persistTableHead
          />
        </section>
      </section>
    </div>
  );
};
export default LeaveManagementMain;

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
      fontWeight: 500,
      fontSize: 12,
      color: "#302F37",
    },
  },
};
