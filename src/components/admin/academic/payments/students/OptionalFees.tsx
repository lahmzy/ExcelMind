"use client";

import Table from "@/components/datatable/Table";
import Modal from "@/components/modal/Modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { moneyFormatter } from "@/lib/utils";
import { Tag } from "iconsax-react";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";

const tableData = [
  {
    profileImage: "/images/user.png",
    student: "Joshua Adamson",
    status: "Fully Paid",
  },
  {
    profileImage: "/images/user.png",
    student: "Joshua Adamson",
    status: "Fully Paid",
  },
];

type TableType = (typeof tableData)[0];

const columns: TableColumn<TableType>[] = [
  {
    name: "Student",
    selector: (row: TableType) => row.student,
    cell: (row: TableType) => (
      <div className="flex items-center gap-[5px]">
        <Image src={row.profileImage} alt="profile" width={24} height={24} className="size-6 rounded-full" />
        <p className="font-medium text-base text-black leading-[21.6px]">{row.student}</p>
      </div>
    ),
  },
  {
    name: "Fees Status",
    selector: (row: TableType) => row.status,
    cell: (row: TableType) => (
      <Badge className="flex rounded-[5px] items-center gap-[5px] bg-[#4BB54326] text-success-green py-1 px-7 text-sm font-medium leading-[18.9px]">
        {row.status}
      </Badge>
    ),
  },
];
const OptionalFees = () => {
  return (
    <Dialog>
      <DialogTrigger className="py-[10px] h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm font-medium leading-[18.9px] flex justify-center gap-2 items-center">
        <Tag size="16" color="#094989" /> Optional fees details
      </DialogTrigger>
      <Modal
        contentProps={{
          className: "lg:w-full max-w-[900px]",
        }}
      >
        <DialogHeader>
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <DialogTitle className="font-bold text-2xl text-black leading-[32.4px] tracking-normal">Optional Fees</DialogTitle>
              <DialogDescription className="text-base font-medium text-grey-500">
                View and manage optional fees payments
              </DialogDescription>
            </div>
            <Button className="bg-[#20744A] text-white py-3 px-[19px] h-auto text-sm font-medium flex gap-[10px]">
              <Image src="/icons/excel-icon.svg" alt="excel" width={16} height={16} />
              Export Data
            </Button>
          </div>
        </DialogHeader>
        <div className="mt-8 grid grid-cols-2">
          <div className="border border-grey-200 rounded-[10px] py-3">
            <div className="px-6 flex justify-between mb-3">
              <div className="space-y-2">
                <p className="font-medium text-base leading-[17.6px]">Sports Club</p>
                <p className="font-medium text-xs leading-[6.2px] text-grey-500">{moneyFormatter(131000000)}</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-sm leading-[18.9px]">10/15 students</p>
                <Progress value={70} className="w-[99px] h-[6px]" />
              </div>
            </div>
            <div className="rounded-none">
              <Table columns={columns} data={[...tableData, ...tableData]} customStyles={customStyles} />
            </div>
          </div>
        </div>
      </Modal>
    </Dialog>
  );
};

const customStyles = {
  headRow: {
    style: {
      background: "#DBE5F0",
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

export default OptionalFees;
