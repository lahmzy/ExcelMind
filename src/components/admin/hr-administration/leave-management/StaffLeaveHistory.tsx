import Modal from "@/components/modal/Modal";
import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Document, PresentionChart } from "iconsax-react";
import Image from "next/image";
import DataTable, { TableColumn } from "react-data-table-component";

const tempData = [
  {
    startDate: "23 Jan 2024",
    leaveType: "Maternity Leave",
    status: "Pending",
    reason: "Childbirth",
    endDate: "22 Feb 2024",
    attachment: "",
  },
];

type TableDataType = (typeof tempData)[0];

const StaffLeaveHistory = () => {
  const columns: TableColumn<TableDataType>[] = [
    {
      name: "Date Range",
      selector: (row: TableDataType) => row.startDate,
      cell: (row: TableDataType) => <p>{`${row.startDate} - ${row.endDate}`}</p>,
    },
    {
      name: "Leave Type",
      selector: (row: TableDataType) => row.leaveType,
    },
    {
      name: "Status",
      selector: (row: TableDataType) => row.status,
    },
    {
      name: "Reason",
      selector: (row: TableDataType) => row.reason,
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
  ];
  return (
    <Modal>
      <DialogTrigger>View Staff Leave History</DialogTrigger>
      <DialogHeader>
        <DialogTitle>Staff Leave History Card</DialogTitle>
        <hr />
      </DialogHeader>
      <main className="space-y-8">
        <div className="rounded-lg bg-[#FBFDFE] py-4 px-5 border border-grey-100">
          <div className="flex gap-6 items-center mb-6">
            <Image src="/images/johnJones.png" alt="profile" width={80} height={80} className="min-w-20 rounded-full size-20" />
            <div className="space-y-2">
              <p className="font-bold text-lg text-black">Johnson Adamson</p>
              <p className="font-medium text-xs text-grey-500">Jooshylola123@gmail.com</p>
              <p className="font-medium text-sm text-primary-blue-300">Teacher</p>
            </div>
          </div>
          <hr />
          <div className="grid grid-cols-4">
            <div className="space-y-2">
              <p className="font-medium text-sm text-grey-500">Gender</p>
              <p className="font-medium text-base text-black">Female</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-sm text-grey-500">Marital Status</p>
              <p className="font-medium text-base text-black">Single</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-sm text-grey-500">Employment Start Date</p>
              <p className="font-medium text-base text-black">Feb 12, 2022</p>
            </div>
            <div className="space-y-2">
              <p className="font-medium text-sm text-grey-500">Department</p>
              <p className="font-medium text-base text-black">Administration</p>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-[#FBFDFE] py-4 px-5 border border-grey-100">
          <div className="bg-white p-[18.46px]">
            <div className="flex items-center gap-[9.23px]">
              <div className="size-[30.7px] bg-[#CFE5FC80] rounded-full flex justify-center items-center">
                <PresentionChart size={18.46} color="#298ECE" />
              </div>
              <p className="font-bold text-sm text-black">Leave History</p>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="space-y-2">
                <p className="font-medium text-xs text-grey-500">Total Leave taken this year</p>
                <p className="text-2xl font-bold text-black">20</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-xs text-grey-500">Most Recent Leave</p>
                <p className="text-2xl font-bold text-black">20</p>
              </div>
              <div className="space-y-2">
                <p className="font-medium text-xs text-grey-500">Leave Approval Rate</p>
                <p className="text-2xl font-bold text-black">20%</p>
              </div>
            </div>
          </div>
        </div>
        <div className="rounded-lg bg-[#FBFDFE] py-4 px-5 border border-grey-100">
          <DataTable
            columns={columns}
            data={tempData || []}
            responsive
            fixedHeader
            fixedHeaderScrollHeight="408px"
            customStyles={customStyles}
            persistTableHead
          />
        </div>
      </main>
    </Modal>
  );
};
export default StaffLeaveHistory;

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
