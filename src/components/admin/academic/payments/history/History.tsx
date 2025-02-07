"use client";

import Table from "@/components/datatable/Table";
import CustomSelect from "@/components/select/CustomSelect";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, moneyFormatter } from "@/lib/utils";
import { Refresh } from "iconsax-react";
import moment from "moment";
import { TableColumn } from "react-data-table-component";

const tableData = [
  {
    profileImage: "/images/user.png",
    name: "Joshua Adamson",
    class: "JSS1- Gold",
    admissionID: "31234094",
    feesPaid: "132000",
    Outstanding: "2000",
    paymentMode: "Installment",
    status: "fully-paid",
  },
  {
    profileImage: "/images/user.png",
    name: "Joshua Adamson",
    class: "JSS1- Gold",
    admissionID: "31234094",
    feesPaid: "132000",
    Outstanding: "2000",
    paymentMode: "One-time",
    status: "partially-paid",
  },
  {
    profileImage: "/images/user.png",
    name: "Joshua Adamson",
    class: "JSS1- Gold",
    admissionID: "31234094",
    feesPaid: "132000",
    Outstanding: "2000",
    paymentMode: "Installment",
    status: "fully-paid",
  },
];

type TableType = (typeof tableData)[0];

const columns: TableColumn<TableType>[] = [
  {
    name: "Transaction ID",
    selector: (row: TableType) => row.feesPaid,
    cell: (row: TableType) => <p className="font-medium">{moneyFormatter(row.feesPaid)}</p>,
  },
  {
    name: "Date",
    selector: (row: TableType) => row.class,
    cell: (row: TableType) => <p>{moment().format("MMM DD, YYYY. HH:mm A")}</p>,
    grow: 2,
  },
  {
    name: "Student Name",
    selector: (row: TableType) => row.name,
    cell: (row: TableType) => (
      <div className="flex items-center gap-[5px]">
        <p className="font-medium text-base text-black leading-[21.6px]">{row.name}</p>
      </div>
    ),
    grow: 2,
  },

  {
    name: "Admission ID",
    selector: (row: TableType) => row.admissionID,
  },

  {
    name: "Amount",
    selector: (row: TableType) => row.Outstanding,
    cell: (row: TableType) => <p className="font-medium">{moneyFormatter(row.Outstanding)}</p>,
  },
  {
    name: "Payment Mode",
    selector: (row: TableType) => row.paymentMode,
    cell: (row: TableType) => <p className="capitalize font-medium">{row.paymentMode}</p>,
  },
  {
    name: "Fees Status",
    selector: (row: TableType) => row.status,
    cell: (row: TableType) => <FeesStatus status={row.status} />,
  },
];

const classOptions = [
  {
    label: "All",
    value: "all",
  },
];
const termOptions = [
  {
    label: "All",
    value: "all",
  },
];

export function FeesStatus({ status }: { status: string }) {
  function generateStatus(status: string) {
    switch (status) {
      case "fully-paid":
        return "Fully Paid";
      case "partially-paid":
        return "Partially Paid";
      case "no-payment":
        return "No Payment Yet";
      default:
        return "Unknown";
    }
  }
  function generateColor(status: string) {
    switch (status) {
      case "fully-paid":
        return "bg-[#4BB54326] text-success-green";
      case "partially-paid":
        return "bg-[#F8A60A33] text-warning-yellow";
      case "no-payment":
        return "bg-grey-200 text-grey-400";
      default:
        return "";
    }
  }
  return (
    <Badge
      className={cn(
        "flex rounded-[5px] items-center justify-center gap-[5px] py-1 px-[17.5px] w-full text-center text-sm font-medium leading-[18.9px]",
        generateColor(status),
      )}
    >
      {generateStatus(status)}
    </Badge>
  );
}
const History = () => {
  return (
    <div className="px-12 py-[29px]">
      <div className="flex justify-between gap-6 flex-wrap">
        <div className="flex gap-2">
          <CustomSelect label="Class: " options={classOptions} />
          <CustomSelect label="Fees Status: " options={classOptions} />
          <CustomSelect label="Term: " options={termOptions} />
        </div>
        <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
          <Refresh color="#094989" size="16" />
          Refresh
        </Button>
      </div>
      <div className="mt-[19px]">
        <Table data={[...tableData, ...tableData, ...tableData, ...tableData]} columns={columns} customStyles={customStyles} />
      </div>
    </div>
  );
};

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
      color: "#302F37",
      fontWeight: 500,
    },
  },
};
export default History;
