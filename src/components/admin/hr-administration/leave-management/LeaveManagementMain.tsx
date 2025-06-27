"use client";

import CustomSelect from "@/components/select/CustomSelect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Activity, ExportSquare, PresentionChart, SearchNormal, UserAdd } from "iconsax-react";
import Link from "next/link";
import DataTable, { TableColumn } from "react-data-table-component";

function EmptyCard({ title, text }: { title: string; text: string }) {
  return (
    <Card className="border-[0.8px] border-grey-100 shadow-[#DBE5F066] shadow-md">
      <CardHeader className="p-[18.46px]">
        <div className="flex items-center gap-[9.23px]">
          <div className="size-[30.7px] bg-[#CFE5FC80] rounded-full flex justify-center items-center">
            <PresentionChart size={18.46} color="#298ECE" />
          </div>
          <CardTitle className="font-bold text-sm text-black">{title}</CardTitle>
        </div>
        <hr />
      </CardHeader>
      <CardContent className="grid place-items-center">
        <div className="flex flex-col gap-6 items-center py-5 pb-10">
          <Activity size={24} color="#4BB543" />
          <p className="text-grey-500 font-medium text-base text-center">{text}</p>
        </div>
      </CardContent>
    </Card>
  );
}

const LeaveManagementMain = () => {
  const columns: TableColumn<any>[] = [
    {
      name: "Staff Name",
      selector: (row: any) => row.fullName,
    },
    {
      name: "Position",
      selector: (row: any) => row.email,
    },
    {
      name: "Leave Type",
      selector: (row: any) => row.classLevelId,
    },
    {
      name: "Start and End Date",
      selector: (row: any) => row.admissionNumber,
    },
    {
      name: "Reason",
      selector: (row: any) => row.parentFullName,
    },
    {
      name: "Attachment",
      selector: (row: any) => row.parentEmail,
    },

    {
      name: "Status",
      selector: (row: any) => row.parentPhone,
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
          <EmptyCard title="Leave Statistics" text="No Statistics Yet" />
          <EmptyCard title="Leave Summary" text="No Summary Yet" />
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
            data={[]}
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
    },
  },
};
