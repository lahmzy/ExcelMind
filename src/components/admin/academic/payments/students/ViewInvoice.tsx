import Table from "@/components/datatable/Table";
import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { cn, moneyFormatter } from "@/lib/utils";
import { Eye, ImportCurve } from "iconsax-react";
import moment from "moment";
import Image from "next/image";
import { TableColumn } from "react-data-table-component";
import { FeesStatus } from "../history/History";

const selectedFees = [
  {
    category: "Compulsory",
    fees: "Tuition Fee",
    amount: "13100000",
  },
  {
    category: "Compulsory",
    fees: "Tuition Fee",
    amount: "13100000",
  },
];

type selectedFeesType = (typeof selectedFees)[0];

const selectedFeesColumn: TableColumn<selectedFeesType>[] = [
  {
    name: "Category",
    selector: (row: selectedFeesType) => row.category,
  },
  {
    name: "Fee",
    selector: (row: selectedFeesType) => row.fees,
  },
  {
    name: "Amount",
    selector: (row: selectedFeesType) => row.amount,
    cell: (row: selectedFeesType) => <p className="font-medium">{moneyFormatter(row.amount)}</p>,
  },
];

const ViewInvoice = () => {
  const isInstallment = true;
  return (
    <Dialog>
      <DialogTrigger className="text-primary-blue-200 flex gap-1 items-center min-w-[50px]">
        <Eye color="#107FEF" size={14} /> <span>View</span>
      </DialogTrigger>
      <Modal
        contentProps={{
          className: "w-full lg:max-w-[1111px]",
        }}
      >
        <div className="flex justify-between items-center mb-8">
          <Image src="/logo.svg" alt="excel-mind logo" width={167.09} height={32.65} className="w-[167.09px] h-[32.65px]" />
          <div className="flex gap-4 items-center">
            <Button className="py-[10px] hover:bg-transparent bg-white h-auto border border-grey-200 rounded-[5px] px-4 text-primary-blue-300 text-sm leading-[18.9px] flex justify-center gap-2 items-center">
              <ImportCurve size="16" color="#094989" />
              Download Invoice
            </Button>
            <div className="py-2 space-y-2 px-3 bg-[#F0F0F0]">
              <p className="font-bold text-xl text-[#5a5a5a]">INVOICE NO: #03032023100</p>
              <p className="text-[#5a5a5a] text-base">Date: 12-01-2025</p>
            </div>
          </div>
        </div>
        <div className="space-y-8">
          <h1 className="font-bold text-4xl text-[#5a5a5a]">Edulyn College</h1>
          <div className="space-y-[14px]">
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Name of Student :</p>
              <p className="text-base text-[#5a5a5a]">Tushar Singh</p>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Class:</p>
              <p className="text-base text-[#5a5a5a]">JSS 2 - GOLD</p>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Admission ID :</p>
              <p className="text-base text-[#5a5a5a]">12312321</p>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Academic Year :</p>
              <p className="text-base text-[#5a5a5a]">2024 / 2025 - Term 1</p>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Payment Mode :</p>
              <p className="text-base text-[#5a5a5a]">Installment</p>
            </div>
            <div className="flex gap-3">
              <p className="text-base font-bold text-[#5a5a5a]">Fees Status :</p>
              <div>
                <FeesStatus status="partially-paid" />
              </div>
            </div>
          </div>
          <div>
            <h2 className="mb-3 font-medium text-lg text-[#000]">Selected Fees</h2>
            <div className="w-full max-w-[436px]">
              <Table columns={selectedFeesColumn} data={selectedFees} customStyles={customStyles} />
            </div>
          </div>
          <div>
            {isInstallment ? (
              <>
                <h2 className="mb-3 font-medium text-lg text-[#000]">Installment Schedule</h2>
                <div className="w-full max-w-[812px]">
                  <Table columns={scheduleColumns} data={scheduleData} customStyles={customStyles} />
                </div>
              </>
            ) : (
              <div className="py-3 px-6 bg-grey-500 flex justify-end text-white gap-8">
                <div className="space-y-2">
                  <p>Payment Date</p>
                  <p>12 - 01- 2025</p>
                </div>
                <div className="space-y-2">
                  <p>Transaction</p>
                  <p>123456789034</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </Dialog>
  );
};

export default ViewInvoice;

const scheduleData = [
  {
    Installment: "Week 1",
    dueDate: "",
    amount: "13100000",
    status: "Paid",
    paymentDate: "",
    transactionId: "13100000",
  },
  {
    Installment: "Week 1",
    dueDate: "",
    amount: "13100000",
    status: "Paid",
    paymentDate: "",
    transactionId: "13100000",
  },
];

type ScheduleType = (typeof scheduleData)[0];

const scheduleColumns: TableColumn<ScheduleType>[] = [
  {
    name: "Installment",
    selector: (row: ScheduleType) => row.Installment,
  },
  {
    name: "Due Date",
    selector: (row: ScheduleType) => row.dueDate,
    cell: (row: ScheduleType) => <p className="font-medium">{moment().format("DD-mm-YYYY")}</p>,
    grow: 2,
  },
  {
    name: "Amount",
    selector: (row: ScheduleType) => row.amount,
    cell: (row: ScheduleType) => <p className="font-medium">{moneyFormatter(row.amount)}</p>,
    grow: 2,
  },
  {
    name: "Status",
    selector: (row: ScheduleType) => row.status,
    cell: (row: ScheduleType) => (
      <p className={cn("font-medium", row.status.toLowerCase() === "paid" ? "text-success-green" : "text-warning-yellow")}>
        {row.status}
      </p>
    ),
  },
  {
    name: "Payment Date",
    selector: (row: ScheduleType) => row.dueDate,
    cell: (row: ScheduleType) => <p className="font-medium">{moment().format("DD-mm-YYYY")}</p>,
  },
  {
    name: "Transaction ID",
    selector: (row: ScheduleType) => row.transactionId,
  },
];

const customStyles = {
  table: {
    style: {
      border: "1px solid #DBE5F0",
      borderTop: 0,
    },
  },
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
